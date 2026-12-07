'use client';

import { useMemo, useState } from 'react';
import type { Place } from '@/lib/data';
import { PlaceGrid } from './Cards';

/** Lista de lugares con chips para filtrar por destino (sin recargar la página). */
export function FilteredPlaces({ places, destinations, empty }: { places: Place[]; destinations: { slug: string; name: string }[]; empty: string }) {
  const [dest, setDest] = useState<string | null>(null);
  const available = useMemo(() => destinations.filter((d) => places.some((p) => p.destination === d.slug)), [destinations, places]);
  const shown = dest ? places.filter((p) => p.destination === dest) : places;

  return (
    <>
      {available.length > 1 && (
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5" role="group" aria-label="Filtrar por destino">
          <Chip active={!dest} onClick={() => setDest(null)}>
            Toda la bahía ({places.length})
          </Chip>
          {available.map((d) => (
            <Chip key={d.slug} active={dest === d.slug} onClick={() => setDest(d.slug)}>
              {d.name}
            </Chip>
          ))}
        </div>
      )}
      <PlaceGrid places={shown} empty={empty} />
    </>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ring-1 transition-colors ${active ? 'bg-noche text-white ring-noche' : 'bg-white text-noche ring-linea hover:ring-noche'}`}>
      {children}
    </button>
  );
}
