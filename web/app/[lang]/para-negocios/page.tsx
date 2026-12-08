import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { alternates, langOf, tr } from '@/lib/i18n';
import { CONTACT_EMAIL, PANEL_URL, SITE_NAME } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]/para-negocios'>): Promise<Metadata> {
  const lang = langOf(await params);
  return {
    title: lang === 'en' ? 'For businesses: get listed in the guide' : 'Para negocios: aparece en la guía',
    description:
      lang === 'en'
        ? `Get found on ${SITE_NAME} and in the app by travelers planning their trip to Puerto Vallarta.`
        : `Haz que los viajeros que planean su viaje a Puerto Vallarta te encuentren en ${SITE_NAME} y en la app.`,
    alternates: alternates(lang, '/para-negocios'),
  };
}

// Paquetes de la fase 2 del plan (básica, destacada, portada). Los precios se fijan al lanzar.
const PLANS = [
  {
    name: 'Básica',
    points: ['Tu ficha en la web y en la app', 'Fotos, horario, mapa y contacto', 'Botón de WhatsApp con tu número'],
    en: { name: 'Basic', points: ['Your listing on the website and in the app', 'Photos, hours, map and contact details', 'WhatsApp button with your number'] },
  },
  {
    name: 'Destacada',
    points: ['Todo lo de la básica', 'Primeros lugares de tu categoría y destino', 'Etiqueta "Recomendado"', 'Botón "Reservar directo" con tu código de descuento'],
    en: { name: 'Featured', points: ['Everything in Basic', 'Top spots in your category and destination', '"Recommended" badge', '"Book direct" button with your discount code'] },
    featured: true,
  },
  {
    name: 'Portada',
    points: ['Todo lo de la destacada', 'Aparición en la portada y en rutas', 'Mención en guías relacionadas'],
    en: { name: 'Homepage', points: ['Everything in Featured', 'A spot on the homepage and in routes', 'Mentions in related guides'] },
  },
];

export default async function BusinessPage({ params }: PageProps<'/[lang]/para-negocios'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(lang === 'en' ? `I want to be listed on ${SITE_NAME}` : `Quiero aparecer en ${SITE_NAME}`)}`;
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="bucerias"
        kicker={t('Para negocios', 'For businesses')}
        title={t('Que te encuentren antes de llegar', 'Get found before they arrive')}
        lead={t('Los viajeros planean su viaje a Puerto Vallarta desde Google y desde la app. Aparece donde ya están buscando.', 'Travelers plan their Puerto Vallarta trip on Google and in the app. Show up where they’re already looking.')}
        crumbs={[{ label: t('Para negocios', 'For businesses'), href: '/para-negocios' }]}
      />
      <div className="wrap py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className={`rounded-[var(--radius-xl2)] p-8 ${p.featured ? 'bg-noche text-white' : 'bg-white ring-1 ring-linea'}`}>
              <p className="font-display text-2xl font-bold">{lang === 'en' ? p.en.name : p.name}</p>
              <ul className="mt-6 space-y-3">
                {(lang === 'en' ? p.en.points : p.points).map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-mango" />
                    <span className={p.featured ? 'text-white/85' : 'text-tinta'}>{pt}</span>
                  </li>
                ))}
              </ul>
              <a href={mail} className={`mt-8 w-full ${p.featured ? 'btn' : 'btn-ghost'}`}>
                {t('Quiero esta', 'I want this one')}
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-tinta">
          {t('¿Ya tienes tu ficha? Edítala desde el', 'Already listed? Edit your listing in the')}{' '}
          <a href={`${PANEL_URL}/business/login`} className="font-bold text-noche underline">
            {t('portal de negocios', 'business portal')}
          </a>
          .
        </p>
      </div>
    </>
  );
}
