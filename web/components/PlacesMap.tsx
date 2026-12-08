'use client';

import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Map as MLMap, Marker } from 'maplibre-gl';

export type MapPoint = {
  id: string;
  name: string;
  href: string;
  subtitle: string;
  lat: number;
  lng: number;
  image?: string | null;
  /** Pin grande (destinos) en vez del punto de un lugar. */
  big?: boolean;
  color?: string;
};

// Centro de la bahía, entre Puerto Vallarta y Punta de Mita.
const BAY_CENTER: [number, number] = [-105.33, 20.68];
// Teselas gratuitas y sin llave de OpenFreeMap (datos de OpenStreetMap).
const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';

async function loadMapLibre() {
  const mod = await import('maplibre-gl');
  // El worker lo copia a public/ el script predev/prebuild de package.json.
  if (!mod.getWorkerUrl().startsWith('/maplibre')) mod.setWorkerUrl('/maplibre-gl-worker.mjs');
  return mod;
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);
}

/**
 * Mapa vectorial con pines propios y ventanas con foto. El scroll de la rueda no hace zoom (para no
 * atrapar la página) salvo en el mapa grande (`wheelZoom`).
 */
export function PlacesMap({
  points,
  center = BAY_CENTER,
  zoom = 12,
  wheelZoom = false,
  fit = true,
  className = 'h-[520px]',
  label = 'Mapa',
}: {
  label?: string;
  points: MapPoint[];
  center?: [number, number];
  zoom?: number;
  wheelZoom?: boolean;
  fit?: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const markers = useRef<Marker[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ml = await loadMapLibre();
      if (cancelled || !box.current) return;
      const m = new ml.Map({ container: box.current, style: STYLE_URL, center, zoom, attributionControl: { compact: true }, scrollZoom: wheelZoom, cooperativeGestures: !wheelZoom });
      m.addControl(new ml.NavigationControl({ showCompass: false }), 'top-right');
      map.current = m;
    })();
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
    };
    // El mapa se crea una vez; los pines se actualizan en el otro efecto.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ml = await loadMapLibre();
      // Espera a que el primer efecto cree el mapa.
      for (let i = 0; i < 50 && !map.current && !cancelled; i++) await new Promise((r) => setTimeout(r, 50));
      const m = map.current;
      if (!m || cancelled) return;
      markers.current.forEach((mk) => mk.remove());
      markers.current = points.map((p) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = p.big ? 'vm-pin vm-pin--destino' : 'vm-pin';
        if (p.color) el.style.setProperty('--pin', p.color);
        el.setAttribute('aria-label', p.name);
        const img = p.image ? `<img src="${escapeHtml(p.image)}" alt="" loading="lazy">` : '';
        const popup = new ml.Popup({ offset: 14, closeButton: false, maxWidth: '240px' }).setHTML(
          `<a class="vm-popup" href="${escapeHtml(p.href)}">${img}<span><strong>${escapeHtml(p.name)}</strong>${escapeHtml(p.subtitle)}</span></a>`,
        );
        return new ml.Marker({ element: el }).setLngLat([p.lng, p.lat]).setPopup(popup).addTo(m);
      });
      if (fit && points.length > 1) {
        const lngs = points.map((p) => p.lng);
        const lats = points.map((p) => p.lat);
        m.fitBounds(
          [
            [Math.min(...lngs), Math.min(...lats)],
            [Math.max(...lngs), Math.max(...lats)],
          ],
          { padding: 60, maxZoom: 15, duration: 0 },
        );
      } else if (points.length === 1) {
        m.jumpTo({ center: [points[0].lng, points[0].lat], zoom: 14 });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [points, fit]);

  return <div ref={box} className={`w-full overflow-hidden rounded-[var(--radius-xl2)] bg-arena-2 ring-1 ring-linea ${className}`} role="region" aria-label={label} />;
}
