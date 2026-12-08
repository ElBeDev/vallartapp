import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import type { Lang } from '@/lib/i18n';
import { photo, type PhotoKey } from '@/lib/photos';
import { Reveal } from '../motion/Reveal';

type Fact = { title: string; text: string; en?: { title: string; text: string }; color?: string; photo?: PhotoKey; rotate: number; offset: string };

// Tarjetas giradas que caen en su lugar al bajar (como "Interesting facts" de armenia.travel).
const FACTS: Fact[] = [
  {
    title: 'Antes se llamaba Las Peñas',
    text: 'El pueblo nació en 1851 como Las Peñas de Santa María de Guadalupe. En 1918 se volvió municipio y tomó el nombre de Puerto Vallarta, en honor a Ignacio L. Vallarta, abogado y gobernador de Jalisco.',
    en: {
      title: 'It used to be called Las Peñas',
      text: 'The town was founded in 1851 as Las Peñas de Santa María de Guadalupe. In 1918 it became a municipality and took the name Puerto Vallarta, after Ignacio L. Vallarta, a lawyer and governor of Jalisco.',
    },
    color: 'bg-noche',
    rotate: 5,
    offset: 'lg:mt-10',
  },
  {
    title: 'Una película la puso en el mapa',
    text: 'En 1963 John Huston filmó "La noche de la iguana" en Mismaloya con Richard Burton y Ava Gardner. El rodaje atrajo a la prensa del mundo y Puerto Vallarta dejó de ser un pueblo de pescadores.',
    en: {
      title: 'A movie put it on the map',
      text: 'In 1963 John Huston shot "The Night of the Iguana" in Mismaloya with Richard Burton and Ava Gardner. The filming drew the world’s press, and Puerto Vallarta stopped being a fishing village.',
    },
    color: 'bg-selva',
    rotate: -9,
    offset: 'lg:mt-24',
  },
  { title: '', text: '', photo: 'ballena-jorobada', rotate: 6, offset: 'lg:mt-0' },
  {
    title: 'Dos estados, una bahía',
    text: 'La Bahía de Banderas, una de las más grandes de México, la comparten Jalisco y Nayarit. El río Ameca marca la frontera: de un lado Puerto Vallarta, del otro la Riviera Nayarit.',
    en: {
      title: 'Two states, one bay',
      text: 'Banderas Bay, one of the largest in Mexico, is shared by Jalisco and Nayarit. The Ameca River is the border: Puerto Vallarta on one side, the Riviera Nayarit on the other.',
    },
    color: 'bg-bugambilia',
    rotate: 7,
    offset: 'lg:mt-32',
  },
  {
    title: 'Cuatro Pueblos Mágicos',
    text: 'Sayulita en la costa y San Sebastián del Oeste, Mascota y Talpa en la sierra: cuatro Pueblos Mágicos a pocas horas de la playa.',
    en: {
      title: 'Four Pueblos Mágicos',
      text: 'Sayulita on the coast, and San Sebastián del Oeste, Mascota and Talpa in the mountains: four Pueblos Mágicos (Magic Towns) a few hours from the beach.',
    },
    color: 'bg-mar',
    rotate: -5,
    offset: 'lg:mt-8',
  },
  { title: '', text: '', photo: 'templo-de-guadalupe', rotate: -6, offset: 'lg:mt-20' },
];

export function Facts({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  return (
    <section className="overflow-hidden py-24">
      <div className="wrap text-center">
        <h2 className="text-4xl font-extrabold sm:text-5xl">{en ? 'Things few people know' : 'Lo que pocos saben'}</h2>
        <p className="mt-3 text-lg text-tinta">{en ? 'Facts about the bay to show off over dinner.' : 'Datos de la bahía para presumir en la sobremesa.'}</p>
      </div>
      <div className="wrap mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14">
        {FACTS.map((f, i) =>
          f.photo ? (
            <Reveal key={i} rotateFrom={f.rotate * 2} rotateTo={f.rotate} delay={i * 120} className={`relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl2)] shadow-xl ${f.offset}`}>
              <Image src={photo(f.photo).src} alt={photo(f.photo, lang).alt} fill sizes="(min-width: 1024px) 25vw, 90vw" className="object-cover" />
            </Reveal>
          ) : (
            <Reveal key={i} rotateFrom={f.rotate * 2} rotateTo={f.rotate} delay={i * 120} className={`self-start rounded-[var(--radius-xl2)] p-7 text-white shadow-xl ${f.color} ${f.offset}`}>
              <Sparkles aria-hidden className="h-7 w-7 text-white/90" />
              <h3 className="mt-6 text-2xl font-bold leading-tight">{en && f.en ? f.en.title : f.title}</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-white/85">{en && f.en ? f.en.text : f.text}</p>
            </Reveal>
          ),
        )}
      </div>
    </section>
  );
}
