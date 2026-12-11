// Marca y URLs del sitio público. La marca es "Vallarta Mágico" (como Tequis Mágico) y el lugar es
// "Puerto Vallarta": en los textos la ciudad nunca va como "Vallarta" a secas. Ojo: una operadora de
// tours ya usa ese nombre y vallartamagico.com (docs/web/plan-de-la-web.md). El dominio final va en
// NEXT_PUBLIC_SITE_URL: puertovallartamagico.com desde el 7 dic 2026 (docs/web/cambio-de-dominio.md).

import type { Lang } from './i18n';

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'Vallarta Mágico';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://puertovallartamagico.com').replace(/\/$/, '');
export const SITE_TAGLINE = 'La Bahía de Banderas como la vive un local';
export const SITE_DESCRIPTION =
  'Guía en español de Puerto Vallarta y la Riviera Nayarit: playas, pueblos, tours, hoteles, dónde comer y qué hacer en toda la Bahía de Banderas.';

export function siteTagline(lang: Lang): string {
  return lang === 'en' ? 'Banderas Bay the way locals live it' : SITE_TAGLINE;
}

export function siteDescription(lang: Lang): string {
  return lang === 'en'
    ? 'A local’s guide to Puerto Vallarta and the Riviera Nayarit: beaches, towns, tours, hotels, where to eat and what to do all around Banderas Bay.'
    : SITE_DESCRIPTION;
}

/** La palabra gigante del pie de página. */
export const FOOTER_WORD = 'Puerto Vallarta';

// La app iOS (ios/). Misma base de datos que este sitio.
export const APP_NAME = 'VallartApp';
export const APP_STORE_URL = 'https://apps.apple.com/mx/app/vallartapp/id6825114276';

// El panel (web-admin/) sirve el aviso de privacidad, términos y soporte de la app.
export const PANEL_URL = process.env.NEXT_PUBLIC_PANEL_URL ?? 'https://panel.puertovallartamagico.com';

/** Sitio en Umami (panel.…/stats, docs/web/analitica.md). Es público: va en el HTML. Sin él no se carga el script. */
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? '';
export const CONTACT_EMAIL = 'elbedev90@gmail.com';
