'use client';

import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { HOTEL_DESTINATIONS } from '@/lib/afiliados';

/** Buscador de hoteles. Manda a /reservar, que arma el enlace de Booking con el id de afiliado. */
export function BookingWidget({ defaultDestination = 'Puerto Vallarta', compact = false, src = 'web' }: { defaultDestination?: string; compact?: boolean; src?: string }) {
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const today = new Date().toISOString().slice(0, 10);
  const [checkin, setCheckin] = useState('');

  const field = 'h-12 w-full rounded-lg border border-linea bg-arena/60 px-3 text-sm text-noche outline-none focus:border-mango';

  return (
    <form action="/reservar" method="get" target="_blank" rel="sponsored nofollow noopener" className={`rounded-[var(--radius-xl2)] bg-white text-noche shadow-xl ${compact ? 'p-5' : 'p-6 sm:p-8'}`}>
      <input type="hidden" name="src" value={src} />
      <label className="block">
        <span className="sr-only">¿A dónde vas?</span>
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
          <span className="mb-1 block text-xs font-semibold text-tinta">Llegada</span>
          <input type="date" name="llegada" min={today} value={checkin} onChange={(e) => setCheckin(e.target.value)} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-tinta">Salida</span>
          <input type="date" name="salida" min={checkin || today} className={field} />
        </label>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Stepper name="adultos" label="Adultos" value={adults} set={setAdults} min={1} max={30} />
        <Stepper name="ninos" label="Niños" value={children} set={setChildren} min={0} max={10} />
      </div>
      <div className="mt-3">
        <Stepper name="cuartos" label="Habitaciones" value={rooms} set={setRooms} min={1} max={30} />
      </div>
      <button type="submit" className="btn mt-5 h-12 w-full text-base">
        Puerto Vallarta, allá voy
      </button>
      <p className="mt-3 text-center text-xs text-tinta">
        Precios y disponibilidad en <strong className="text-mar">Booking.com</strong>
      </p>
    </form>
  );
}

function Stepper({ name, label, value, set, min, max }: { name: string; label: string; value: number; set: (n: number) => void; min: number; max: number }) {
  return (
    <div className="flex h-12 items-center justify-between rounded-lg border border-linea bg-arena/60 px-3 text-sm">
      <span className="text-tinta">{label}</span>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`Menos ${label.toLowerCase()}`} disabled={value <= min} onClick={() => set(value - 1)} className="rounded p-1 disabled:opacity-30">
          <Minus className="h-3.5 w-3.5" />
        </button>
        <output aria-live="polite" className="w-5 text-center font-bold">
          {value}
        </output>
        <button type="button" aria-label={`Más ${label.toLowerCase()}`} disabled={value >= max} onClick={() => set(value + 1)} className="rounded p-1 disabled:opacity-30">
          <Plus className="h-3.5 w-3.5" />
        </button>
      </span>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
