#!/usr/bin/env bash
# Publica el sitio (web/) o el panel (web-admin/) en el VPS. Uso, desde la raíz del repo:
#   scripts/deploy-vps.sh web
#   scripts/deploy-vps.sh panel
#
# Sube el código con rsync, compila en una carpeta nueva (releases/<app>-<fecha>), cambia el enlace
# /var/www/vallarta/<app> y recarga PM2. Si la compilación falla, lo que está en línea no se toca; si
# la versión nueva no responde, regresa sola a la anterior. Detalle: docs/infra/vps.md.
set -euo pipefail

APP="${1:-}"
case "$APP" in
  web) SRC=web; PORT=3010 ;;
  panel) SRC=web-admin; PORT=3011 ;;
  *) echo "Uso: $0 web|panel" >&2; exit 1 ;;
esac

HOST="${VPS_HOST:-root@72.60.173.175}"
BASE=/var/www/vallarta
STAMP=$(date +%Y%m%d-%H%M%S)
REL="$BASE/releases/$APP-$STAMP"
cd "$(dirname "$0")/.."

# Las fotos en varios tamaños se hacen aquí y suben ya listas (web/scripts/hacer-fotos.mjs).
if [ "$APP" = web ]; then (cd web && npm run --silent fotos); fi
# Fechas del sitemap: salen de git, que en el servidor no está.
if [ "$APP" = web ]; then node scripts/lastmod.mjs; fi

echo "→ Subiendo $SRC/ a $HOST:$BASE/src/$APP/"
rsync -az --delete \
  --exclude node_modules --exclude .next --exclude '.env*' --exclude .vercel \
  --exclude 'public/maplibre-gl-worker.mjs' --exclude '*.tsbuildinfo' \
  "./$SRC/" "$HOST:$BASE/src/$APP/"

echo "→ Compilando en $REL (con prioridad baja, para no estorbar a Tequis Mágico)"
ssh "$HOST" bash -s -- "$APP" "$REL" "$PORT" "$BASE" <<'REMOTE'
set -euo pipefail
APP=$1; REL=$2; PORT=$3; BASE=$4
cp -a "$BASE/src/$APP" "$REL"
# rsync excluye .next pero no lo borra en el VPS: sin esto cada versión heredaba la caché vieja de
# Turbopack y la compilación fallaba con "next/font/google queries have exactly one entry" (7 dic 2026).
rm -rf "$REL/.next"
ln -s "/etc/vallarta/$APP.env" "$REL/.env.production.local"
cd "$REL"
nice -n 19 ionice -c3 npm ci --no-audit --no-fund --loglevel=error
NODE_OPTIONS=--max-old-space-size=1536 NEXT_TELEMETRY_DISABLED=1 nice -n 19 ionice -c3 npm run build

PREV=$(readlink -f "$BASE/$APP" 2>/dev/null || true)
ln -sfn "$REL" "$BASE/$APP"
pm2 startOrReload "$BASE/ecosystem.config.cjs" --only "vallarta-$APP" --update-env >/dev/null

ok=0
for i in $(seq 1 20); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/" || true)
  if [ "$code" = "200" ] || [ "$code" = "307" ] || [ "$code" = "308" ]; then ok=1; break; fi
  sleep 2
done
if [ "$ok" != "1" ]; then
  echo "✗ La versión nueva no responde (último código: $code)." >&2
  if [ -n "$PREV" ] && [ -d "$PREV" ]; then
    ln -sfn "$PREV" "$BASE/$APP"
    pm2 reload "vallarta-$APP" --update-env >/dev/null
    echo "↩ Regresé a $PREV" >&2
  fi
  exit 1
fi
pm2 save >/dev/null

# Se quedan las últimas 3 versiones de esta app.
ls -1dt "$BASE/releases/$APP-"* | tail -n +4 | xargs -r rm -rf
echo "✓ vallarta-$APP en línea con $(basename "$REL")"
REMOTE

# Avisa a Bing y compañía de las páginas del sitemap (IndexNow). Si falla no importa: la web ya quedó publicada.
if [ "$APP" = web ]; then node scripts/indexnow.mjs || echo "IndexNow no respondió; córrelo luego con: node scripts/indexnow.mjs"; fi
