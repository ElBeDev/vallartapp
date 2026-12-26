'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Fila horizontal con flechas (y deslizamiento normal en celular). */
export function Carousel({ title, lead, children, labels = ['Anteriores', 'Siguientes'] }: { title: string; lead?: string; children: ReactNode; labels?: [string, string] }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="py-20">
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.05]">{title}</h2>
          {lead && <p className="mt-3 text-[1.05rem] text-tinta">{lead}</p>}
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" aria-label={labels[0]} disabled={edge.start} onClick={() => move(-1)} className="rounded-full p-2 transition-opacity disabled:opacity-25">
            <ArrowLeft className="h-7 w-7" />
          </button>
          <button type="button" aria-label={labels[1]} disabled={edge.end} onClick={() => move(1)} className="rounded-full p-2 transition-opacity disabled:opacity-25">
            <ArrowRight className="h-7 w-7" />
          </button>
        </div>
      </div>
      {/* scroll-px igual a px: sin él, el ajuste (snap) mueve la fila solo al abrir y Chrome deja de medir
          el LCP, así que PageSpeed no podía calificar la portada (25 dic 2026). */}
      <div
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-2 sm:scroll-px-[max(2rem,calc((100vw-1240px)/2+2rem))] sm:px-[max(2rem,calc((100vw-1240px)/2+2rem))]"
      >
        {children}
      </div>
    </section>
  );
}

export function CarouselItem({ children, className = 'w-[72vw] sm:w-[300px]' }: { children: ReactNode; className?: string }) {
  return <div className={`shrink-0 snap-start ${className}`}>{children}</div>;
}
