import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { display, sans } from '../fonts';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { LANGS, LOCALE, alternates, isLang, tr } from '@/lib/i18n';
import { buildNav } from '@/lib/nav';
import { SITE_NAME, SITE_URL, siteDescription } from '@/lib/site';
import '../globals.css';


// Los dos idiomas se generan en el build; cualquier otro primer segmento es 404 por el notFound().
// No uses `dynamicParams = false` aquí: Next lo aplicaría a todas las rutas hijas y un lugar nuevo
// del panel daría 404 hasta volver a compilar (lo aprendió Tequis).
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = tr(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} · ${t('Guía de Puerto Vallarta y la Riviera Nayarit', 'Puerto Vallarta & Riviera Nayarit travel guide')}`,
      template: `%s · ${SITE_NAME}`,
    },
    description: siteDescription(lang),
    openGraph: { type: 'website', locale: lang === 'en' ? 'en_US' : 'es_MX', alternateLocale: lang === 'en' ? 'es_MX' : 'en_US', siteName: SITE_NAME, images: ['/fotos/vallarta-aerea.jpg'] },
    twitter: { card: 'summary_large_image' },
    alternates: alternates(lang, '/'),
  };
}

export const viewport: Viewport = { themeColor: '#0e1a2b' };

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = tr(lang);
  return (
    <html lang={LOCALE[lang]} className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          {t('Saltar al contenido', 'Skip to content')}
        </a>
        {/* Todas las páginas abren con foto oscura: el encabezado empieza transparente. */}
        <SiteHeader nav={buildNav(lang)} lang={lang} overlay />
        <main id="contenido">{children}</main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
