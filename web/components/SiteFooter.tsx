import Link from 'next/link';
import { APP_STORE_URL, CONTACT_EMAIL, FOOTER_WORD, SITE_NAME } from '@/lib/site';
import { href, tr, type Lang } from '@/lib/i18n';
import { Logo } from './Logo';

function columns(lang: Lang): { title: string; links: { label: string; href: string }[] }[] {
  const t = tr(lang);
  const h = (p: string) => href(lang, p);
  return [
    {
      title: t('Explora', 'Explore'),
      links: [
        { label: t('Destinos', 'Destinations'), href: h('/destinos') },
        { label: t('Qué hacer', 'Things to do'), href: h('/que-hacer') },
        { label: t('Rutas', 'Routes'), href: h('/rutas') },
        { label: t('Guías', 'Guides'), href: h('/guias') },
        { label: t('Eventos', 'Events'), href: h('/eventos') },
        { label: t('Mapa', 'Map'), href: h('/mapa') },
      ],
    },
    {
      title: t('Planea', 'Plan'),
      links: [
        { label: t('Cómo llegar', 'Getting there'), href: h('/planea/como-llegar') },
        { label: t('Traslados del aeropuerto', 'Airport transfers'), href: h('/planea/traslados') },
        { label: t('Cuándo ir', 'When to go'), href: h('/planea/cuando-ir') },
        { label: t('Cómo moverse', 'Getting around'), href: h('/planea/moverse') },
        { label: t('Dónde hospedarse', 'Where to stay'), href: h('/guias/donde-hospedarse-en-puerto-vallarta') },
      ],
    },
    {
      title: SITE_NAME,
      links: [
        { label: t('Para negocios', 'For businesses'), href: h('/para-negocios') },
        { label: t('Descarga la app', 'Get the app'), href: h('/app') },
        { label: t('Créditos de fotos', 'Photo credits'), href: h('/creditos') },
        { label: t('Aviso de privacidad', 'Privacy notice'), href: h('/privacidad') },
        { label: t('Contacto', 'Contact'), href: `mailto:${CONTACT_EMAIL}` },
      ],
    },
  ];
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <footer className="mt-24 overflow-hidden rounded-t-[var(--radius-hero)] bg-arena-2 pt-16">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-tinta">
            {t('Guía en español de Puerto Vallarta y la Riviera Nayarit: lo que vale la pena, contado por gente de aquí.', 'A guide to Puerto Vallarta and the Riviera Nayarit: what’s worth your time, told by people who live here.')}
          </p>
          <a href={APP_STORE_URL} className="btn mt-6" rel="noopener">
            {t('Descarga la app gratis', 'Get the free app')}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns(lang).map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-display text-sm font-bold">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-tinta hover:text-noche">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="wrap mt-12 flex flex-col gap-2 border-t border-linea py-6 text-xs text-tinta sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE_NAME}. {t('Fotos de Wikimedia Commons con licencia libre.', 'Photos from Wikimedia Commons under free licenses.')}</p>
        <p>{t('Algunos enlaces de reserva son de afiliado: si reservas, recibimos una comisión sin costo extra para ti.', 'Some booking links are affiliate links: if you book, we earn a commission at no extra cost to you.')}</p>
      </div>
      <div aria-hidden className="wrap select-none">
        <p className="pb-8 pt-2 text-center font-display text-[clamp(2.2rem,9.2vw,8.6rem)] font-extrabold leading-none tracking-[0.005em] whitespace-nowrap text-mango sm:pb-12">{FOOTER_WORD}</p>
      </div>
    </footer>
  );
}
