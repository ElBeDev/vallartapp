import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHero } from '@/components/PageHero';
import { PHOTOS } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Créditos de las fotos',
  description: 'Autores y licencias de las fotografías del sitio, todas de Wikimedia Commons.',
  alternates: { canonical: '/creditos' },
  robots: { index: false },
};

export default function CreditsPage() {
  return (
    <>
      <PageHero photoKey="rio-cuale" kicker="Créditos" title="Las fotos de esta guía" lead="Todas vienen de Wikimedia Commons con licencia libre. Gracias a quienes las compartieron." crumbs={[{ label: 'Créditos', href: '/creditos' }]} />
      <ul className="wrap grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(PHOTOS).map(([key, p]) => (
          <li key={key} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-linea">
            <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
              <Image src={p.src} alt="" fill sizes="112px" className="object-cover" />
            </span>
            <span className="min-w-0 text-sm">
              <span className="block font-semibold">{p.alt}</span>
              <span className="block text-tinta">
                {p.author} · {p.license}
              </span>
              <a href={p.source} target="_blank" rel="noopener" className="text-mango-2 underline">
                Ver en Commons
              </a>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
