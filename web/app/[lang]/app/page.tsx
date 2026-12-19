import type { Metadata } from 'next';
import { CalendarDays, Heart, Map, Search } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { alternates, langOf, tr } from '@/lib/i18n';
import { APP_NAME, APP_STORE_URL } from '@/lib/site';

export async function generateMetadata({ params }: PageProps<'/[lang]/app'>): Promise<Metadata> {
  const lang = langOf(await params);
  return {
    title: lang === 'en' ? `${APP_NAME}: the Puerto Vallarta app` : `${APP_NAME}: la app de Puerto Vallarta`,
    description:
      lang === 'en'
        ? `Get ${APP_NAME} free for iPhone: places, events, a map and favorites for all of Banderas Bay.`
        : `Descarga ${APP_NAME} gratis para iPhone: lugares, eventos, mapa y favoritos de toda la Bahía de Banderas.`,
    alternates: alternates(lang, '/app'),
  };
}

const FEATURES = [
  { icon: Search, title: 'Busca y filtra', text: 'Por categoría, zona, precio y lo que está abierto ahora.', en: ['Search and filter', 'By category, area, price and what’s open right now.'] },
  { icon: Map, title: 'Mapa de la bahía', text: 'Todos los lugares con tu ubicación, para ver qué tienes cerca.', en: ['Map of the bay', 'Every place plus your location, so you can see what’s nearby.'] },
  { icon: Heart, title: 'Tus favoritos', text: 'Guarda lugares y eventos para armar tu viaje.', en: ['Your favorites', 'Save places and events to plan your trip.'] },
  { icon: CalendarDays, title: 'Eventos', text: 'Fiestas, mercados y festivales de la bahía, por mes y los de cada semana.', en: ['Events', 'Festivals, markets and celebrations around the bay, by month and every week.'] },
];

export default async function AppPage({ params }: PageProps<'/[lang]/app'>) {
  const lang = langOf(await params);
  const t = tr(lang);
  return (
    <>
      <PageHero
        lang={lang}
        photoKey="sayulita-dron"
        kicker={t('La app', 'The app')}
        title={lang === 'en' ? `${APP_NAME}, the bay on your iPhone` : `${APP_NAME}, la bahía en tu iPhone`}
        lead={t('Los mismos lugares y eventos que esta guía, en tu bolsillo.', 'The same places and events as this guide, in your pocket.')}
        crumbs={[{ label: t('La app', 'The app'), href: '/app' }]}
      >
        <a href={APP_STORE_URL} className="btn mt-8" rel="noopener">
          {t('Descargar gratis en App Store', 'Download free on the App Store')}
        </a>
      </PageHero>
      <div className="wrap grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="rounded-[var(--radius-xl2)] bg-white p-7 ring-1 ring-linea">
              <Icon aria-hidden className="h-8 w-8 text-mango-2" />
              <p className="mt-5 font-display text-xl font-bold">{lang === 'en' ? f.en[0] : f.title}</p>
              <p className="mt-2 text-tinta">{lang === 'en' ? f.en[1] : f.text}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
