'use client'

// "Enlaces de reserva": la página del lugar en cada plataforma (tabla listing_links). Se guarda aparte
// del formulario principal. La URL va limpia, sin afiliado: el sitio lo pone al redirigir por
// /ir/<slug>/<plataforma>, con el ref_code de la ficha en el sid. Plan: docs/datos/plan-de-fichas.md.

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { ExternalLink, Loader2, X } from 'lucide-react'

const WEB_URL = process.env.NEXT_PUBLIC_WEB_URL ?? 'https://puertovallartamagico.com'

const LABELS: Record<string, string> = {
  booking: 'Booking.com',
  expedia: 'Expedia',
  hotelscom: 'Hoteles.com',
  vrbo: 'Vrbo',
  civitatis: 'Civitatis',
  getyourguide: 'GetYourGuide',
  viator: 'Viator',
  discovercars: 'Discover Cars',
}

// Dominio que debe tener cada URL: evita pegar la de otra plataforma o un enlace acortado.
const HOSTS: Record<string, RegExp> = {
  booking: /(^|\.)booking\.com$/,
  expedia: /(^|\.)expedia\.(com|mx|com\.mx)$/,
  hotelscom: /(^|\.)(hotels|hoteles)\.com$/,
  vrbo: /(^|\.)vrbo\.com$/,
  civitatis: /(^|\.)civitatis\.com$/,
  getyourguide: /(^|\.)getyourguide\.(com|es|com\.mx)$/,
  viator: /(^|\.)viator\.com$/,
  discovercars: /(^|\.)discovercars\.com$/,
}

/** Plataformas posibles por categoría (Booking solo en hoteles: prohíbe contenido de alcohol). */
function platformsFor(category: string): string[] {
  if (category === 'Hotels') return ['booking', 'expedia', 'hotelscom', 'vrbo']
  if (['Activities', 'Yacht Rentals', 'Spas & Wellness'].includes(category)) return ['civitatis', 'getyourguide', 'viator']
  if (category === 'Car & Moto Rental') return ['discovercars', 'expedia']
  return []
}

/** La página sin parámetros (fechas, afiliados de otros) ni ancla; null si no es de esa plataforma. */
function cleanUrl(platform: string, raw: string): string | null {
  try {
    const url = new URL(raw.trim())
    if (url.protocol !== 'https:' || !HOSTS[platform]?.test(url.hostname)) return null
    return `${url.origin}${url.pathname}`
  } catch {
    return null
  }
}

type Row = { platform: string; url: string; notes: string; checked_at: string | null }

export default function ListingLinksEditor({ listingId, category, slug, refCode }: { listingId: string; category: string; slug?: string; refCode?: string }) {
  const supabase = createClient()
  const [rows, setRows] = useState<Row[]>([])
  const [status, setStatus] = useState<'loading' | 'idle' | 'saving'>('loading')
  const allowed = platformsFor(category)

  useEffect(() => {
    supabase
      .from('listing_links')
      .select('platform, url, notes, checked_at')
      .eq('listing_id', listingId)
      .order('platform')
      .then(({ data, error }) => {
        if (error) toast.error(`Booking links: ${error.message}`)
        setRows((data ?? []).map((l) => ({ platform: l.platform, url: l.url, notes: l.notes ?? '', checked_at: l.checked_at })))
        setStatus('idle')
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingId])

  const free = allowed.filter((p) => !rows.some((r) => r.platform === p))
  const misplaced = rows.filter((r) => !allowed.includes(r.platform))

  async function save() {
    const clean: { listing_id: string; platform: string; url: string; notes: string | null }[] = []
    for (const r of rows.filter((r) => r.url.trim())) {
      const url = cleanUrl(r.platform, r.url)
      if (!url) {
        toast.error(`${LABELS[r.platform]}: not an https page on ${LABELS[r.platform]}`)
        return
      }
      if (!allowed.includes(r.platform)) {
        toast.error(`${LABELS[r.platform]} is not allowed for ${category}`)
        return
      }
      clean.push({ listing_id: listingId, platform: r.platform, url, notes: r.notes.trim() || null })
    }
    setStatus('saving')
    const keep = clean.map((c) => c.platform)
    let del = supabase.from('listing_links').delete().eq('listing_id', listingId)
    if (keep.length) del = del.not('platform', 'in', `(${keep.join(',')})`)
    const { error: delError } = await del
    const { error } = delError ? { error: delError } : clean.length ? await supabase.from('listing_links').upsert(clean, { onConflict: 'listing_id,platform' }) : { error: null }
    setStatus('idle')
    if (error) {
      toast.error(error.message)
      return
    }
    setRows(clean.map((c) => ({ platform: c.platform, url: c.url, notes: c.notes ?? '', checked_at: rows.find((r) => r.platform === c.platform)?.checked_at ?? null })))
    toast.success('Booking links saved. The website shows them within 5 minutes.')
  }

  return (
    <section className="bg-white rounded-xl border p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-semibold text-slate-800 text-lg">Booking links</h2>
        <span className="text-sm text-slate-500">
          {refCode && <>Code <strong className="font-mono">{refCode}</strong></>}
          {slug && <> · URL <a className="underline" href={`${WEB_URL}/lugar/${slug}`} target="_blank" rel="noopener">/lugar/{slug}</a></>}
        </span>
      </div>
      <p className="text-sm text-slate-500">
        The exact page of this place on each platform, without parameters. Open it in the browser first: same place
        (name, address), bookable. The affiliate tag is added by the website when someone clicks.
      </p>

      {status === 'loading' && <p className="text-sm text-slate-400">Loading…</p>}
      {allowed.length === 0 && status !== 'loading' && (
        <p className="text-sm text-slate-400">No booking platforms for {category} (never Booking outside hotels).</p>
      )}
      {misplaced.length > 0 && (
        <p className="text-sm text-red-600">Remove {misplaced.map((r) => LABELS[r.platform]).join(', ')}: not allowed for {category}.</p>
      )}

      {rows.map((row, i) => (
        <div key={row.platform} className="space-y-2 border-t pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-medium text-slate-700">{LABELS[row.platform] ?? row.platform}</span>
            <div className="flex items-center gap-3 text-sm">
              {row.url && (
                <a className="flex items-center gap-1 text-slate-500 hover:underline" href={row.url} target="_blank" rel="noopener noreferrer">
                  Open <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {slug && row.url && (
                <a className="flex items-center gap-1 text-orange-600 hover:underline" href={`${WEB_URL}/ir/${slug}/${row.platform}?src=panel`} target="_blank" rel="noopener noreferrer" title="Goes through the website, with our affiliate tag">
                  Test <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <button type="button" className="text-red-600 hover:underline flex items-center gap-1" onClick={() => setRows(rows.filter((_, j) => j !== i))}>
                <X className="h-3 w-3" /> Remove
              </button>
            </div>
          </div>
          <Input
            value={row.url}
            placeholder={row.platform === 'booking' ? 'https://www.booking.com/hotel/mx/….html' : 'https://…'}
            onChange={(e) => setRows(rows.map((r, j) => (j === i ? { ...r, url: e.target.value } : r)))}
          />
          <Input
            value={row.notes}
            placeholder="Notes: how it was checked (address matches…)"
            className="text-sm"
            onChange={(e) => setRows(rows.map((r, j) => (j === i ? { ...r, notes: e.target.value } : r)))}
          />
          {row.checked_at && <p className="text-xs text-slate-400">Checked on {String(row.checked_at).slice(0, 10)}</p>}
        </div>
      ))}

      {free.length > 0 && status !== 'loading' && (
        <div className="flex flex-wrap gap-2 border-t pt-4">
          {free.map((p) => (
            <button
              key={p}
              type="button"
              className="rounded-full border px-3 py-1 text-sm hover:bg-slate-50"
              onClick={() => setRows([...rows, { platform: p, url: '', notes: '', checked_at: null }])}
            >
              + {LABELS[p]}
            </button>
          ))}
        </div>
      )}

      {(rows.length > 0 || allowed.length > 0) && (
        <Button type="button" onClick={save} disabled={status !== 'idle'} variant="outline" className="gap-2">
          {status === 'saving' && <Loader2 className="h-4 w-4 animate-spin" />} Save booking links
        </Button>
      )}
    </section>
  )
}
