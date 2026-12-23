import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { hasAffiliate, PLATFORM_LABELS } from '@/lib/afiliados';
import { outLink, type OutLink } from '@/lib/enlaces';
import { href, tr, type Lang } from '@/lib/i18n';

/**
 * Tarjetas de tours, traslados o autos de lib/enlaces.ts. Cada una sale por /ir/x/<clave>?src=<página>,
 * que pone el afiliado en el servidor. `src` dice desde qué página fue el clic (sale en los reportes).
 */
export function TourLinks({ keys, src, title, lead, dark = false, lang }: { keys: string[]; src: string; title?: string; lead?: string; dark?: boolean; lang: Lang }) {
  const t = tr(lang);
  const found = keys.flatMap((k) => {
    const l = outLink(k, lang);
    return l ? [{ key: k, ...l } as OutLink & { key: string }] : [];
  });
  // Primero lo que paga comisión (Discover Cars todavía no tiene plantilla).
  const links = [...found.filter((l) => hasAffiliate(l.platform)), ...found.filter((l) => !hasAffiliate(l.platform))];
  if (links.length === 0) return null;
  return (
    <section>
      {title && <h2 className={`text-3xl font-extrabold ${dark ? 'text-white' : ''}`}>{title}</h2>}
      {lead && <p className={`mt-2 max-w-2xl ${dark ? 'text-white/75' : 'text-tinta'}`}>{lead}</p>}
      <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${title || lead ? 'mt-6' : ''}`}>
        {links.map((l) => (
          <a
            key={l.key}
            href={`/ir/x/${l.key}?src=${encodeURIComponent(src)}${lang === 'en' ? '&lang=en' : ''}`}
            target="_blank"
            rel="sponsored nofollow noopener"
            className={`group flex flex-col justify-between gap-4 rounded-[var(--radius-xl2)] p-5 ring-1 transition-shadow hover:shadow-lg ${dark ? 'bg-white/10 text-white ring-white/15' : 'bg-white ring-linea'}`}
          >
            <span>
              <span className={`eyebrow ${dark ? 'text-mango' : 'text-mango-2'}`}>{l.kicker ?? PLATFORM_LABELS[l.platform]}</span>
              <span className="mt-1.5 block font-display text-lg font-bold leading-snug">{l.label}</span>
              {l.note && <span className={`mt-1 block text-sm ${dark ? 'text-white/70' : 'text-tinta'}`}>{l.note}</span>}
            </span>
            <span className="flex items-center gap-1.5 text-sm font-bold">
              {l.cta ?? `${t('Ver en', 'See on')} ${PLATFORM_LABELS[l.platform]}`}
              <ArrowUpRight aria-hidden className="h-4 w-4 text-mango transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
      <p className={`mt-4 text-xs ${dark ? 'text-white/60' : 'text-tinta'}`}>
        {t('Enlaces de afiliado: si reservas, recibimos una comisión sin costo extra para ti.', 'Affiliate links: if you book, we earn a commission at no extra cost to you.')}{' '}
        <Link href={`${href(lang, '/privacidad')}#afiliados`} className="underline">
          {t('Más información', 'Learn more')}
        </Link>
        .
      </p>
    </section>
  );
}
