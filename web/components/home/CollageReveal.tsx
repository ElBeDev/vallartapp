'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { photo, type PhotoKey } from '@/lib/photos';

// La foto del centro crece hasta llenar la pantalla mientras las de los lados se abren hacia fuera,
// como el collage de armenia.travel. El avance (0 → 1) se guarda en --p y todo lo demás es CSS.
const LEFT: PhotoKey[] = ['ballena-jorobada', 'tacos', 'yelapa', 'rio-mascota'];
const RIGHT: PhotoKey[] = ['sayulita-pueblo', 'islas-marietas', 'san-sebastian-del-oeste', 'malecon-palmeras'];
const CENTER: PhotoKey = 'templo-de-guadalupe';

export function CollageReveal({ lang }: { lang: 'es' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '0.35');
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      el.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const side = (keys: PhotoKey[], dir: -1 | 1) => (
    <div
      className="grid w-[24vw] max-w-[300px] grid-cols-1 gap-4"
      style={{ transform: `translateX(calc(${dir} * var(--p) * 60vw))`, opacity: 'calc(1 - var(--p) * 1.4)' }}
    >
      {keys.map((k, i) => {
        const p = photo(k, lang);
        return (
          <div key={k} className={`relative overflow-hidden rounded-2xl ${i % 2 ? 'aspect-[4/3]' : 'aspect-[4/5]'} ${i > 1 ? 'hidden md:block' : ''}`}>
            <Image src={p.src} alt={p.alt} fill sizes="25vw" className="object-cover" />
          </div>
        );
      })}
    </div>
  );

  const center = photo(CENTER, lang);

  return (
    <div ref={ref} className="relative h-[260vh] bg-noche" style={{ '--p': 0 } as React.CSSProperties}>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center gap-4 overflow-hidden px-4">
        {side(LEFT, -1)}
        <div
          className="relative shrink-0 overflow-hidden"
          style={{
            width: 'calc(34vw + var(--p) * 66vw)',
            height: 'calc(70svh + var(--p) * 30svh)',
            borderRadius: 'calc((1 - var(--p)) * 1.25rem)',
          }}
        >
          <Image src={center.src} alt={center.alt} fill sizes="100vw" className="object-cover" />
          <span className="absolute inset-0 bg-noche" style={{ opacity: 'calc(var(--p) * 0.45)' }} />
          <p
            className="absolute inset-x-0 bottom-[12%] px-6 text-center font-display text-[clamp(2rem,6vw,5rem)] font-extrabold leading-none text-white"
            style={{ opacity: 'calc((var(--p) - 0.55) * 3)' }}
          >
            {lang === 'en' ? 'This is Puerto Vallarta.' : 'Esto es Puerto Vallarta.'}
          </p>
        </div>
        {side(RIGHT, 1)}
      </div>
    </div>
  );
}
