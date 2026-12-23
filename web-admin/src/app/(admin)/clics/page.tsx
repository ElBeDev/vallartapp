import { createClient } from '@/lib/supabase/server'
import { MousePointerClick } from 'lucide-react'

// Clics de salida de la web (tabla clicks, web/lib/clics.ts): qué fichas, enlaces y páginas mandan gente
// a reservar o a contactar. Solo admins pueden leerla (RLS). Los últimos 30 días.
export const dynamic = 'force-dynamic'

type Click = { created_at: string; kind: 'lugar' | 'enlace' | 'buscador'; target: string; channel: string | null; ref_code: string | null; src: string | null; lang: string | null }

const DAYS = 30
// Desde aquí la web solo cuenta clics de personas (web/lib/clics.ts). Los renglones anteriores siguen en la
// tabla, pero casi todos son de bots: no se muestran.
const COUNT_FROM = '2026-12-19T17:22:00Z'
const KIND_LABEL: Record<Click['kind'], string> = { lugar: 'Botones de fichas', enlace: 'Enlaces de tours, traslados y autos', buscador: 'Buscador de hoteles' }
// Salidas que pagan comisión (el resto son WhatsApp, sitio, redes y mapa del negocio).
const AFFILIATE = new Set(['booking', 'expedia', 'hotelscom', 'vrbo', 'civitatis', 'getyourguide', 'viator', 'discovercars', 'suntransfers'])

function top<T>(rows: T[], key: (r: T) => string, n = 15): [string, number][] {
  const m = new Map<string, number>()
  for (const r of rows) m.set(key(r), (m.get(key(r)) ?? 0) + 1)
  return [...m].sort((a, b) => b[1] - a[1]).slice(0, n)
}

function Table({ title, rows, empty = 'Sin clics todavía.' }: { title: string; rows: [string, number][]; empty?: string }) {
  return (
    <section className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <h2 className="px-4 py-3 font-semibold text-slate-700 border-b bg-slate-50">{title}</h2>
      {rows.length === 0 ? (
        <p className="px-4 py-6 text-sm text-slate-400">{empty}</p>
      ) : (
        <table className="w-full text-sm">
          <tbody>
            {rows.map(([label, n]) => (
              <tr key={label} className="border-b last:border-0">
                <td className="px-4 py-2 text-slate-700 break-all">{label}</td>
                <td className="px-4 py-2 text-right font-semibold text-slate-800 tabular-nums">{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

export default async function ClicsPage() {
  const supabase = await createClient()
  const since = new Date(Math.max(Date.now() - DAYS * 86_400_000, Date.parse(COUNT_FROM))).toISOString()
  const { data, error } = await supabase
    .from('clicks')
    .select('created_at, kind, target, channel, ref_code, src, lang')
    .gte('created_at', since)
    .order('created_at', { ascending: false })
    .limit(50_000)
  const clicks = (data ?? []) as Click[]
  const affiliate = clicks.filter((c) => (c.kind !== 'lugar' && c.channel !== 'messenger') || AFFILIATE.has(c.channel ?? ''))
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3"><MousePointerClick className="h-7 w-7 text-teal-500" /> Clics</h1>
        <p className="text-slate-500 mt-1">
          Salidas de puertovallartamagico.com en los últimos {DAYS} días (botones de las fichas, enlaces de tours y el buscador de hoteles).
          Las visitas a las páginas están en Umami. Cuenta desde el 19 de diciembre de 2026: lo anterior era casi todo de bots.
        </p>
      </div>

      {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">⚠️ {error.message}</div>}

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          ['Clics', clicks.length],
          ['A plataformas con comisión', affiliate.length],
          ['Transporte propio (Messenger)', clicks.filter((c) => c.channel === 'messenger').length],
          ['Hoy', clicks.filter((c) => c.created_at.slice(0, 10) === today).length],
          ['Desde la versión en inglés', clicks.filter((c) => c.lang === 'en').length],
        ].map(([label, n]) => (
          <div key={label} className="bg-white rounded-xl border p-5 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold text-slate-800 tabular-nums mt-1">{n}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Table title="Fichas con más clics (ref_code · lugar)" rows={top(clicks.filter((c) => c.kind === 'lugar'), (c) => `${c.ref_code ?? '—'} · ${c.target}`)} />
        <Table title="Por plataforma o canal" rows={top(clicks, (c) => c.channel ?? '—')} />
        <Table title="Enlaces de tours, traslados y autos" rows={top(clicks.filter((c) => c.kind === 'enlace'), (c) => c.target)} />
        <Table title="Páginas de donde salen (src)" rows={top(clicks, (c) => c.src ?? '—')} />
        <Table title="Buscador de hoteles, por destino" rows={top(clicks.filter((c) => c.kind === 'buscador'), (c) => c.target)} />
        <Table title="Por tipo" rows={top(clicks, (c) => KIND_LABEL[c.kind])} />
      </div>
    </div>
  )
}
