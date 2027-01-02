'use client';

import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { HOTEL_DESTINATIONS } from '@/lib/afiliados';
import { tr, type Lang } from '@/lib/i18n';

/** Buscador de hoteles. Manda a /reservar, que arma el enlace con el id de afiliado. Abre Booking, o Expedia con
 *  `platform="expedia"`: para páginas de fiesta, donde Booking no puede ir (lib/hoteles-evento.ts). */
export function BookingWidget({ defaultDestination = 'Puerto Vallarta', compact = false, src = 'web', lang = 'es', platform = 'booking' }: { defaultDestination?: string; compact?: boolean; src?: string; lang?: Lang; platform?: 'booking' | 'expedia' }) {
  const t = tr(lang);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const today = new Date().toISOString().slice(0, 10);
  const [checkin, setCheckin] = useState('');

  const field = 'h-12 w-full rounded-lg border border-linea bg-arena/60 px-3 text-sm text-noche outline-none focus:border-mango';

  return (
    <form action="/reservar" method="get" target="_blank" rel="sponsored nofollow noopener" className={`rounded-[var(--radius-xl2)] bg-white text-noche shadow-xl ${compact ? 'p-5' : 'p-6 sm:p-8'}`}>
      <input type="hidden" name="src" value={src} />
      {lang === 'en' && <input type="hidden" name="lang" value="en" />}
      {platform === 'expedia' && <input type="hidden" name="en" value="expedia" />}
      <label className="block">
        <span className="sr-only">{t('¿A dónde vas?', 'Where to?')}</span>
        <select name="destino" defaultValue={defaultDestination} className={field}>
          {HOTEL_DESTINATIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-tinta">{t('Llegada', 'Check-in')}</span>
          <input type="date" name="llegada" min={today} value={checkin} onChange={(e) => setCheckin(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-tinta">{t('Salida', 'Check-out')}</span>
          <input type="date" name="salida" min={checkin || today} className={field} />
        </label>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Stepper lang={lang} name="adultos" label={t('Adultos', 'Adults')} value={adults} set={setAdults} min={1} max={30} />
        <Stepper lang={lang} name="ninos" label={t('Niños', 'Children')} value={children} set={setChildren} min={0} max={10} />
      </div>
      <div className="mt-3">
        <Stepper lang={lang} name="cuartos" label={t('Habitaciones', 'Rooms')} value={rooms} set={setRooms} min={1} max={30} />
      </div>
      <button type="submit" className="btn mt-5 h-12 w-full text-base">
        {t('Puerto Vallarta, allá voy', 'Find hotels in Puerto Vallarta')}
      </button>
      <p className="mt-3 text-center text-xs text-tinta">
        {t('Precios y disponibilidad en', 'Prices and availability on')} <strong className="text-mar">{platform === 'expedia' ? 'Expedia' : 'Booking.com'}</strong>
      </p>
    </form>
  );
}

function Stepper({ name, label, value, set, min, max, lang }: { lang: Lang; name: string; label: string; value: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="flex h-12 items-center justify-between rounded-lg border border-linea bg-arena/60 px-3 text-sm">
      <span className="text-tinta">{label}</span>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`${lang === 'en' ? 'Fewer' : 'Menos'} ${label.toLowerCase()}`} disabled={value <= min} onClick={() => set(value - 1)} className="rounded p-1 disabled:opacity-30">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <output aria-live="polite" className="w-5 text-center font-bold">
          {value}
        </output>
        <button type="button" aria-label={`${lang === 'en' ? 'More' : 'Más'} ${label.toLowerCase()}`} disabled={value >= max} onClick={() => set(value + 1)} className="rounded p-1 disabled:opacity-30">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </span>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
