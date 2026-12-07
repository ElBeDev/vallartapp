'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Mountain, Palmtree, Landmark, UtensilsCrossed } from 'lucide-react';
import { photo, type PhotoKey } from '@/lib/photos';

type Card = { title: string; href: string; photo: PhotoKey };

const TABS: { key: string; label: string; icon: typeof Palmtree; cards: Card[] }[] = [
  {
    key: 'mar',
    label: 'Playas y mar',
    icon: Palmtree,
    cards: [
      { title: 'Islas Marietas', href: '/destinos/islas-marietas', photo: 'islas-marietas' },
      { title: 'Playas escondidas', href: '/rutas/playas-escondidas', photo: 'las-animas' },
      { title: 'Temporada de ballenas', href: '/guias/temporada-de-ballenas', photo: 'ballena-jorobada' },
    ],
  },
  {
    key: 'cocina',
    label: 'Cocina',
    icon: UtensilsCrossed,
    cards: [
      { title: 'Ruta del taco', href: '/rutas/ruta-del-taco', photo: 'tacos' },
      { title: 'Restaurantes', href: '/que-hacer/restaurantes', photo: 'pescado-zarandeado' },
      { title: 'Bares y vida nocturna', href: '/que-hacer/bares', photo: 'malecon-atardecer' },
    ],
  },
  {
    key: 'aventura',
    label: 'Naturaleza y aventura',
    icon: Mountain,
    cards: [
      { title: 'Tours y actividades', href: '/que-hacer/tours', photo: 'rio-mascota' },
      { title: 'Yelapa, solo en lancha', href: '/destinos/yelapa', photo: 'yelapa' },
      { title: 'Yates y lanchas', href: '/que-hacer/yates', photo: 'marina-vallarta' },
    ],
  },
  {
    key: 'pueblos',
    label: 'Pueblos y cultura',
    icon: Landmark,
    cards: [
      { title: 'Pueblos Mágicos de la sierra', href: '/rutas/pueblos-magicos-de-la-sierra', photo: 'san-sebastian-del-oeste' },
      { title: 'Centro y Malecón', href: '/destinos/centro', photo: 'templo-de-guadalupe' },
      { title: 'Sayulita', href: '/destinos/sayulita', photo: 'sayulita-pueblo' },
    ],
  },
];

export function InterestTabs() {
  const [active, setActive] = useState(TABS[0].key);
  const tab = TABS.find((t) => t.key === active)!;

  return (
    <section className="wrap py-24">
      <div role="tablist" aria-label="Qué te gusta" className="no-scrollbar mx-auto flex w-max max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm ring-1 ring-linea">
        {TABS.map((t) => {
          const Icon = t.icon;
          const selected = t.key === active;
          return (
            <button
              key={t.key}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${t.key}`}
              id={`tab-${t.key}`}
              onClick={() => setActive(t.key)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors sm:px-5 ${selected ? 'bg-noche text-white' : 'text-noche hover:bg-arena'}`}
            >
              <Icon aria-hidden className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${tab.key}`} aria-labelledby={`tab-${tab.key}`} className="mt-12 grid gap-6 md:grid-cols-3">
        {tab.cards.map((c, i) => {
          const p = photo(c.photo);
          return (
            <Link
              key={`${tab.key}-${c.href}`}
              href={c.href}
              className={`tab-card group block self-start overflow-hidden rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea transition-transform duration-500 hover:-translate-y-1 ${i === 1 ? 'md:mt-8' : i === 2 ? 'md:mt-16' : ''}`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="block px-5 py-5 text-center font-display text-xl font-bold">{c.title}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
