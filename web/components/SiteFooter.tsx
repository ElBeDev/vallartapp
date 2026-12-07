import Link from 'next/link';
import { APP_STORE_URL, CONTACT_EMAIL, FOOTER_WORD, SITE_NAME } from '@/lib/site';
import { Logo } from './Logo';

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Explora',
    links: [
      { label: 'Destinos', href: '/destinos' },
      { label: 'Qué hacer', href: '/que-hacer' },
      { label: 'Rutas', href: '/rutas' },
      { label: 'Guías', href: '/guias' },
      { label: 'Eventos', href: '/eventos' },
      { label: 'Mapa', href: '/mapa' },
    ],
  },
  {
    title: 'Planea',
    links: [
      { label: 'Cómo llegar', href: '/planea/como-llegar' },
      { label: 'Traslados del aeropuerto', href: '/planea/traslados' },
      { label: 'Cuándo ir', href: '/planea/cuando-ir' },
      { label: 'Cómo moverse', href: '/planea/moverse' },
      { label: 'Dónde hospedarse', href: '/guias/donde-hospedarse-en-puerto-vallarta' },
    ],
  },
  {
    title: SITE_NAME,
    links: [
      { label: 'Para negocios', href: '/para-negocios' },
      { label: 'Descarga la app', href: '/app' },
      { label: 'Créditos de fotos', href: '/creditos' },
      { label: 'Aviso de privacidad', href: '/privacidad' },
      { label: 'Contacto', href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 overflow-hidden rounded-t-[var(--radius-hero)] bg-arena-2 pt-16">
      <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-tinta">
            Guía en español de Puerto Vallarta y la Riviera Nayarit: lo que vale la pena, contado por gente de aquí.
          </p>
          <a href={APP_STORE_URL} className="btn mt-6" rel="noopener">
            Descarga la app gratis
          </a>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((col) => (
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
        <p>© {new Date().getFullYear()} {SITE_NAME}. Fotos de Wikimedia Commons con licencia libre.</p>
        <p>Algunos enlaces de reserva son de afiliado: si reservas, recibimos una comisión sin costo extra para ti.</p>
      </div>
      <div aria-hidden className="wrap select-none">
        <p className="pb-8 pt-2 text-center font-display text-[clamp(2.2rem,9.2vw,8.6rem)] font-extrabold leading-none tracking-[0.005em] whitespace-nowrap text-mango sm:pb-12">{FOOTER_WORD}</p>
      </div>
    </footer>
  );
}
