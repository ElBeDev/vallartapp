import Image from 'next/image';
import Link from 'next/link';
import { href, tr, type Lang } from '@/lib/i18n';
import { photo, type PhotoKey } from '@/lib/photos';
import { SITE_URL } from '@/lib/site';

/** Encabezado de páginas internas: foto con esquinas redondeadas abajo, migas y título. */
export function PageHero({
  photoKey,
  title,
  kicker,
  lead,
  crumbs = [],
  children,
  lang,
}: {
  lang: Lang;
  photoKey: PhotoKey;
  title: string;
  kicker?: string;
  lead?: string;
  crumbs?: { label: string; href: string }[];
  children?: React.ReactNode;
}) {
  const t = tr(lang);
  const p = photo(photoKey, lang);
  return (
    <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden rounded-b-[var(--radius-hero)] bg-noche pb-12 pt-32 text-white">
      <Image src={p.src} alt={p.alt} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-noche/90 via-noche/35 to-noche/20" />
      {crumbs.length > 0 && (
        // Las mismas migas que se ven, para Google y Bing.
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [{ label: t('Inicio', 'Home'), href: '/' }, ...crumbs].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: `${SITE_URL}${href(lang, c.href)}` })),
            }).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <div className="wrap">
        {crumbs.length > 0 && (
          <nav aria-label={t('Migas', 'Breadcrumb')} className="mb-4 flex flex-wrap gap-2 text-sm text-white/80">
            <Link href={href(lang, '/')} className="hover:text-white">
              {t('Inicio', 'Home')}
            </Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex gap-2">
                <span aria-hidden>/</span>
                <Link href={href(lang, c.href)} className="hover:text-white">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        {kicker && <p className="eyebrow mb-3 text-mango">{kicker}</p>}
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.02] sm:text-6xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>}
        {children}
      </div>
      <p className="absolute bottom-3 right-6 text-[0.65rem] text-white/60">
        {t('Foto', 'Photo')}: {p.author} · {p.license}
      </p>
    </section>
  );
}

/** Título de sección con texto opcional y acción a la derecha. */
export function SectionTitle({ title, lead, action, light = false }: { title: string; lead?: string; action?: React.ReactNode; light?: boolean }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.05]">{title}</h2>
        {lead && <p className={`mt-3 max-w-xl text-[1.05rem] ${light ? 'text-white/75' : 'text-tinta'}`}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}
