import type { Metadata } from 'next';
import { Bell, Heart, Map, Search } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { APP_NAME, APP_STORE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: `${APP_NAME}: la app de Puerto Vallarta`,
  description: `Descarga ${APP_NAME} gratis para iPhone: lugares, eventos, mapa y favoritos de toda la Bahía de Banderas.`,
  alternates: { canonical: '/app' },
};

const FEATURES = [
  { icon: Search, title: 'Busca y filtra', text: 'Por categoría, zona, precio y lo que está abierto ahora.' },
  { icon: Map, title: 'Mapa de la bahía', text: 'Todos los lugares con tu ubicación, para ver qué tienes cerca.' },
  { icon: Heart, title: 'Tus favoritos', text: 'Guarda lugares y eventos para armar tu viaje.' },
  { icon: Bell, title: 'Avisos', text: 'Entérate de lo que pasa esta semana en la bahía.' },
];

export default function AppPage() {
  return (
    <>
      <PageHero photoKey="sayulita-dron" kicker="La app" title={`${APP_NAME}, la bahía en tu iPhone`} lead="Los mismos lugares y eventos que esta guía, en tu bolsillo." crumbs={[{ label: 'La app', href: '/app' }]}>
        <a href={APP_STORE_URL} className="btn mt-8" rel="noopener">
          Descargar gratis en App Store
        </a>
      </PageHero>
      <div className="wrap grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="rounded-[var(--radius-xl2)] bg-white p-7 ring-1 ring-linea">
              <Icon aria-hidden className="h-8 w-8 text-mango-2" />
              <p className="mt-5 font-display text-xl font-bold">{f.title}</p>
              <p className="mt-2 text-tinta">{f.text}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
