// Marca y URLs del sitio público. La marca es "Vallarta Mágico" (como Tequis Mágico) y el lugar es
// "Puerto Vallarta": en los textos la ciudad nunca va como "Vallarta" a secas. Ojo: una operadora de
// tours ya usa ese nombre y vallartamagico.com (docs/web/plan-de-la-web.md). El dominio final va en
// NEXT_PUBLIC_SITE_URL (hoy vallartamagico.tech, provisional hasta tener el nombre definitivo).

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? 'Vallarta Mágico';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vallartamagico.tech').replace(/\/$/, '');
export const SITE_TAGLINE = 'La Bahía de Banderas como la vive un local';
export const SITE_DESCRIPTION =
  'Guía en español de Puerto Vallarta y la Riviera Nayarit: playas, pueblos, tours, hoteles, dónde comer y qué hacer en toda la Bahía de Banderas.';

/** La palabra gigante del pie de página. */
export const FOOTER_WORD = 'Puerto Vallarta';

// La app iOS (ios/). Misma base de datos que este sitio.
export const APP_NAME = 'VallartApp';
export const APP_STORE_URL = 'https://apps.apple.com/mx/app/vallartapp/id6825114276';

// El panel (web-admin/) sirve el aviso de privacidad, términos y soporte de la app.
export const PANEL_URL = process.env.NEXT_PUBLIC_PANEL_URL ?? 'https://vallartapp.vercel.app';
export const CONTACT_EMAIL = 'elbedev90@gmail.com';
