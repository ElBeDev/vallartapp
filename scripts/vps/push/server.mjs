// Avisos push de VallartApp en el VPS: reemplaza la Edge Function `send-push-notification` de Supabase
// (supabase/functions/send-push-notification). Sin dependencias: Node 22 (http2 y crypto).
// Escucha en 127.0.0.1:54360; nginx la publica en https://api.puertovallartamagico.com/functions/v1/.
// PM2: `vallarta-push`. Variables: /opt/vallarta-backend/.env (JWT_SECRET, SERVICE_ROLE_KEY) y
// /etc/vallarta/push.env (APNS_KEY_ID, APNS_TEAM_ID, APNS_KEY_FILE, APNS_BUNDLE_ID). Ver docs/infra/backend-vps.md.
//
// A diferencia de la función original, solo deja pasar a un admin (is_admin() en la base) o a la llave
// service_role. Si todavía no hay llave de APNs, igual guarda el aviso en la bandeja (tabla notifications).
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import http2 from 'node:http2';

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^"(.*)"$/, '$1');
  }
}
loadEnv('/opt/vallarta-backend/.env');
loadEnv('/etc/vallarta/push.env');

const PORT = 54360;
const REST = 'http://127.0.0.1:54300';
const { JWT_SECRET, SERVICE_ROLE_KEY } = process.env;
const APNS = {
  keyId: process.env.APNS_KEY_ID ?? '',
  teamId: process.env.APNS_TEAM_ID ?? '',
  keyFile: process.env.APNS_KEY_FILE ?? '',
  bundleId: process.env.APNS_BUNDLE_ID ?? 'com.bener.VallartApp',
};
const apnsReady = () => Boolean(APNS.keyId && APNS.teamId && APNS.keyFile && fs.existsSync(APNS.keyFile));

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, apikey, x-client-info',
};

const b64url = (buf) => Buffer.from(buf).toString('base64url');

/** Verifica un JWT HS256 firmado con JWT_SECRET. Devuelve el payload o null. */
function verifyJwt(token) {
  const [h, p, s] = token.split('.');
  if (!h || !p || !s) return null;
  const expected = crypto.createHmac('sha256', JWT_SECRET).update(`${h}.${p}`).digest('base64url');
  if (expected.length !== s.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(s))) return null;
  const payload = JSON.parse(Buffer.from(p, 'base64url').toString());
  if (payload.exp && payload.exp < Date.now() / 1000) return null;
  return payload;
}

async function rest(path, { token = SERVICE_ROLE_KEY, method = 'GET', body } = {}) {
  const res = await fetch(`${REST}${path}`, {
    method,
    headers: { apikey: token, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.status === 204 || method !== 'GET' ? null : res.json();
}

async function isAllowed(authHeader) {
  const token = (authHeader ?? '').replace(/^Bearer\s+/i, '');
  const claims = token && verifyJwt(token);
  if (!claims) return false;
  if (claims.role === 'service_role') return true;
  if (claims.role !== 'authenticated') return false;
  const res = await fetch(`${REST}/rpc/is_admin`, { method: 'POST', headers: { apikey: token, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: '{}' });
  return res.ok && (await res.json()) === true;
}

let apnsJwt = { token: '', at: 0 };
function apnsToken() {
  // Apple acepta el mismo token hasta 1 hora; se renueva cada 50 minutos.
  if (apnsJwt.token && Date.now() - apnsJwt.at < 50 * 60 * 1000) return apnsJwt.token;
  const header = b64url(JSON.stringify({ alg: 'ES256', kid: APNS.keyId }));
  const claims = b64url(JSON.stringify({ iss: APNS.teamId, iat: Math.floor(Date.now() / 1000) }));
  const sig = crypto.sign('sha256', Buffer.from(`${header}.${claims}`), { key: fs.readFileSync(APNS.keyFile, 'utf8'), dsaEncoding: 'ieee-p1363' });
  apnsJwt = { token: `${header}.${claims}.${b64url(sig)}`, at: Date.now() };
  return apnsJwt.token;
}

function sendApns(session, deviceToken, payload) {
  return new Promise((resolve) => {
    const req = session.request({
      ':method': 'POST',
      ':path': `/3/device/${deviceToken}`,
      authorization: `bearer ${apnsToken()}`,
      'apns-push-type': 'alert',
      'apns-topic': APNS.bundleId,
      'apns-priority': '10',
      'content-type': 'application/json',
    });
    let status = 0;
    let data = '';
    req.on('response', (h) => (status = h[':status']));
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      if (status !== 200) console.warn('APNs', status, deviceToken.slice(0, 8), data);
      resolve(status === 200);
    });
    req.on('error', (e) => {
      console.error('APNs error', e.message);
      resolve(false);
    });
    req.end(JSON.stringify(payload));
  });
}

async function handle(body) {
  const { title, body: text, type = 'broadcast', userIds, listingId, eventId, sandbox = false, saveToInbox = true } = body;
  if (!title || !text) return [400, { error: 'title and body required' }];

  const filter = userIds?.length ? `&user_id=in.(${userIds.map(encodeURIComponent).join(',')})` : '';
  const tokens = (await rest(`/device_tokens?select=user_id,token${filter}`)) ?? [];

  let sent = 0;
  let failed = 0;
  if (tokens.length && apnsReady()) {
    const session = http2.connect(sandbox ? 'https://api.sandbox.push.apple.com' : 'https://api.push.apple.com');
    try {
      for (const { token } of tokens) {
        const ok = await sendApns(session, token, { aps: { alert: { title, body: text }, badge: 1, sound: 'default' }, listing_id: listingId, event_id: eventId, type });
        if (ok) sent++;
        else failed++;
      }
    } finally {
      session.close();
    }
  }

  if (saveToInbox) {
    const base = { title, body: text, type, listing_id: listingId ?? null, event_id: eventId ?? null, is_read: false };
    const rows = userIds?.length ? userIds.map((uid) => ({ ...base, user_id: uid })) : [{ ...base, user_id: null }];
    await rest('/notifications', { method: 'POST', body: rows });
  }

  return [200, { sent, failed, tokens: tokens.length, apns: apnsReady() ? 'ok' : 'sin llave de APNs: solo se guardó en la bandeja' }];
}

http
  .createServer(async (req, res) => {
    const reply = (status, obj) => {
      res.writeHead(status, { ...CORS, 'Content-Type': 'application/json' });
      res.end(JSON.stringify(obj));
    };
    if (req.method === 'OPTIONS') return reply(204, {});
    if (req.method === 'GET' && req.url === '/health') return reply(200, { ok: true, apns: apnsReady() });
    if (req.method !== 'POST' || !req.url.startsWith('/send-push-notification')) return reply(404, { error: 'not found' });
    try {
      if (!(await isAllowed(req.headers.authorization))) return reply(401, { error: 'Unauthorized' });
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const [status, obj] = await handle(JSON.parse(raw || '{}'));
      reply(status, obj);
    } catch (e) {
      console.error('send-push-notification:', e);
      reply(500, { error: String(e.message ?? e) });
    }
  })
  .listen(PORT, '127.0.0.1', () => console.log(`vallarta-push en 127.0.0.1:${PORT} (APNs ${apnsReady() ? 'listo' : 'sin llave'})`));
