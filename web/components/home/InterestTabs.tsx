'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Mountain, Palmtree, Landmark, UtensilsCrossed } from 'lucide-react';
import { href, type Lang } from '@/lib/i18n';
import { photo, type PhotoKey } from '@/lib/photos';

type Card = { title: string; en: string; href: string; photo: PhotoKey };

const TABS: { key: string; label: string; en: string; icon: typeof Palmtree; cards: Card[] }[] = [
  {
    key: 'mar',
    label: 'Playas y mar',
    en: 'Beaches & sea',
    icon: Palmtree,
    cards: [
      { title: 'Islas Marietas', en: 'Marieta Islands', href: '/destinos/islas-marietas', photo: 'islas-marietas' },
      { title: 'Playas escondidas', en: 'Hidden beaches', href: '/rutas/playas-escondidas', photo: 'las-animas' },
      { title: 'Temporada de ballenas', en: 'Whale season', href: '/guias/temporada-de-ballenas', photo: 'ballena-jorobada' },
    ],
  },
  {
    key: 'cocina',
    label: 'Cocina',
    en: 'Food',
    icon: UtensilsCrossed,
    cards: [
      { title: 'Ruta del taco', en: 'Taco trail', href: '/rutas/ruta-del-taco', photo: 'tacos' },
      { title: 'Restaurantes', en: 'Restaurants', href: '/que-hacer/restaurantes', photo: 'pescado-zarandeado' },
      { title: 'Bares y vida nocturna', en: 'Bars & nightlife', href: '/que-hacer/bares', photo: 'malecon-atardecer' },
    ],
  },
  {
    key: 'aventura',
    label: 'Naturaleza y aventura',
    en: 'Nature & adventure',
    icon: Mountain,
    cards: [
      { title: 'Tours y actividades', en: 'Tours & activities', href: '/que-hacer/tours', photo: 'rio-mascota' },
      { title: 'Yelapa, solo en lancha', en: 'Yelapa, by boat only', href: '/destinos/yelapa', photo: 'yelapa' },
      { title: 'Yates y lanchas', en: 'Yachts & boats', href: '/que-hacer/yates', photo: 'marina-vallarta' },
    ],
  },
  {
    key: 'pueblos',
    label: 'Pueblos y cultura',
    en: 'Towns & culture',
    icon: Landmark,
    cards: [
      { title: 'Pueblos Mágicos de la sierra', en: 'Mountain Pueblos Mágicos', href: '/rutas/pueblos-magicos-de-la-sierra', photo: 'san-sebastian-del-oeste' },
      { title: 'Centro y Malecón', en: 'Downtown & Malecón', href: '/destinos/centro', photo: 'templo-de-guadalupe' },
      { title: 'Sayulita', en: 'Sayulita', href: '/destinos/sayulita', photo: 'sayulita-pueblo' },
    ],
  },
];

export function InterestTabs({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const [active, setActive] = useState(TABS[0].key);
  const tab = TABS.find((t) => t.key === active)!;

  return (
    <section className="wrap py-24">
      <div role="tablist" aria-label={en ? 'What are you into?' : 'Qué te gusta'} className="no-scrollbar mx-auto flex w-max max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-sm ring-1 ring-linea">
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
              {en ? t.en : t.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${tab.key}`} aria-labelledby={`tab-${tab.key}`} className="mt-12 grid gap-6 md:grid-cols-3">
        {tab.cards.map((c, i) => {
          const p = photo(c.photo, lang);
          return (
            <Link
              key={`${tab.key}-${c.href}`}
              href={href(lang, c.href)}
              className={`tab-card group block self-start overflow-hidden rounded-[var(--radius-xl2)] bg-white ring-1 ring-linea transition-transform duration-500 hover:-translate-y-1 ${i === 1 ? 'md:mt-8' : i === 2 ? 'md:mt-16' : ''}`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </span>
              <span className="block px-5 py-5 text-center font-display text-xl font-bold">{en ? c.en : c.title}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
