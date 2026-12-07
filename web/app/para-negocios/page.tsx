import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { CONTACT_EMAIL, PANEL_URL, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Para negocios: aparece en la guía',
  description: `Haz que los viajeros que planean su viaje a Puerto Vallarta te encuentren en ${SITE_NAME} y en la app.`,
  alternates: { canonical: '/para-negocios' },
};

// Paquetes de la fase 2 del plan (básica, destacada, portada). Los precios se fijan al lanzar.
const PLANS = [
  { name: 'Básica', points: ['Tu ficha en la web y en la app', 'Fotos, horario, mapa y contacto', 'Botón de WhatsApp con tu número'] },
  { name: 'Destacada', points: ['Todo lo de la básica', 'Primeros lugares de tu categoría y destino', 'Etiqueta "Recomendado"', 'Botón "Reservar directo" con tu código de descuento'], featured: true },
  { name: 'Portada', points: ['Todo lo de la destacada', 'Aparición en la portada y en rutas', 'Mención en guías relacionadas'] },
];

export default function BusinessPage() {
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quiero aparecer en ${SITE_NAME}`)}`;
  return (
    <>
      <PageHero photoKey="bucerias" kicker="Para negocios" title="Que te encuentren antes de llegar" lead="Los viajeros planean su viaje a Puerto Vallarta desde Google y desde la app. Aparece donde ya están buscando." crumbs={[{ label: 'Para negocios', href: '/para-negocios' }]} />
      <div className="wrap py-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.name} className={`rounded-[var(--radius-xl2)] p-8 ${p.featured ? 'bg-noche text-white' : 'bg-white ring-1 ring-linea'}`}>
              <p className="font-display text-2xl font-bold">{p.name}</p>
              <ul className="mt-6 space-y-3">
                {p.points.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-mango" />
                    <span className={p.featured ? 'text-white/85' : 'text-tinta'}>{t}</span>
                  </li>
                ))}
              </ul>
              <a href={mail} className={`mt-8 w-full ${p.featured ? 'btn' : 'btn-ghost'}`}>
                Quiero esta
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-tinta">
          ¿Ya tienes tu ficha? Edítala desde el{' '}
          <a href={`${PANEL_URL}/business/login`} className="font-bold text-noche underline">
            portal de negocios
          </a>
          .
        </p>
      </div>
    </>
  );
}
