'use client';

import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/i18n';

// Selector de fechas del bloque "Reserva tu estancia" (ficha de hotel), igual que el de Tequis. Agrega
// ?ci=&co=&ad= a los enlaces de /ir/ marcados con data-stay; /ir/ las pasa a la plataforma (Booking,
// Expedia…) y al mensaje de WhatsApp (lib/afiliados.ts: withStay). Booking solo paga si reservan en la
// misma sesión: con fechas, el enlace cae directo en la disponibilidad. Las fechas se recuerdan en este
// navegador (localStorage) para la siguiente ficha; si no hay localStorage, simplemente no se recuerdan.

const KEY = 'vm-stay';

function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function todayIso(): string {
  // El día en Puerto Vallarta (America/Mexico_City).
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date());
}

export function StayDates({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const en = lang === 'en';
  const ref = useRef<HTMLDivElement>(null);
  const [ci, setCi] = useState('');
  const [co, setCo] = useState('');
  const [ad, setAd] = useState(2);
  const [min, setMin] = useState('');

  useEffect(() => {
    const today = todayIso();
    let saved: { ci?: string; co?: string; ad?: number } | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    } catch {
      /* sin localStorage */
    }
    // Se lee después de montar (el servidor no conoce la fecha ni el localStorage de quien visita).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMin(today);
    if (saved?.ci && saved.co && saved.ci >= today && saved.co > saved.ci) {
      setCi(saved.ci);
      setCo(saved.co);
      if (saved.ad) setAd(saved.ad);
    }
  }, []);

  useEffect(() => {
    const valid = ci && co && co > ci;
    ref.current?.querySelectorAll<HTMLAnchorElement>('a[data-stay]').forEach((a) => {
      const u = new URL(a.href);
      for (const k of ['ci', 'co', 'ad']) u.searchParams.delete(k);
      if (valid) {
        u.searchParams.set('ci', ci);
        u.searchParams.set('co', co);
        u.searchParams.set('ad', String(ad));
      }
      a.href = u.toString();
    });
    if (valid) {
      try {
        localStorage.setItem(KEY, JSON.stringify({ ci, co, ad }));
      } catch {
        /* sin localStorage */
      }
    }
  }, [ci, co, ad]);

  const field = 'mt-1 w-full rounded-xl bg-arena px-3 py-2 text-noche ring-1 ring-linea';
  return (
    <div ref={ref} className="space-y-3">
      <div className="grid grid-cols-2 gap-3 text-sm">
        <label className="block">
          <span className="text-tinta">{en ? 'Check-in' : 'Llegada'}</span>
          <input
            type="date"
            value={ci}
            min={min || undefined}
            onChange={(e) => {
              const v = e.target.value;
              setCi(v);
              if (v && (!co || co <= v)) setCo(addDays(v, 1));
            }}
            className={field}
          />
        </label>
        <label className="block">
          <span className="text-tinta">{en ? 'Check-out' : 'Salida'}</span>
          <input type="date" value={co} min={ci ? addDays(ci, 1) : min || undefined} onChange={(e) => setCo(e.target.value)} className={field} />
        </label>
      </div>
      <label className="block text-sm">
        <span className="text-tinta">{en ? 'Guests' : 'Personas'}</span>
        <select value={ad} onChange={(e) => setAd(Number(e.target.value))} className={field}>
          {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      {children}
    </div>
  );
}
