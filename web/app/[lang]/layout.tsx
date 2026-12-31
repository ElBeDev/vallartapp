import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { display, sans } from '../fonts';
import { ClickMark } from '@/components/ClickMark';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { LANGS, LOCALE, alternates, isLang, tr } from '@/lib/i18n';
import { buildNav } from '@/lib/nav';
import { PANEL_URL, SITE_NAME, SITE_URL, siteDescription, UMAMI_WEBSITE_ID } from '@/lib/site';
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
    // Deja que Google enseñe las fotos grandes (Discover, resultados con foto). Una página con su propio `robots`, aunque sea
    // `undefined`, borra esto: las fichas solo lo ponen si llevan noindex.
    robots: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    // Bing Webmaster Tools (10 dic 2026): verificación por etiqueta meta. No la quites: Bing la revisa de vez en cuando.
    verification: { other: { 'msvalidate.01': 'BE9BCE65316BD46A7B16FB785A2752DF' } },
  };
}

export const viewport: Viewport = { themeColor: '#0e1a2b' };

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = tr(lang);
  return (
    <html lang={LOCALE[lang]} className={`${display.variable} ${sans.variable}`}>
      {UMAMI_WEBSITE_ID && (
        <head>
          {/* Analítica propia sin cookies (Umami en nuestro VPS, docs/web/analitica.md): no guarda la IP ni
              necesita banner. data-domains: solo cuenta en el dominio del sitio (no en local). Respeta
              "No rastrear". Los clics de salida se cuentan aparte, en /ir/ (lib/clics.ts). */}
          <script
            defer
            src={`${PANEL_URL}/stats/script.js`}
            data-website-id={UMAMI_WEBSITE_ID}
            data-domains={new URL(SITE_URL).hostname}
            data-do-not-track="true"
          />
        </head>
      )}
      <body>
        <ClickMark />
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
