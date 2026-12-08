import Link from 'next/link';
import { PageHero } from '@/components/PageHero';

// notFound() dentro de una página: no recibe params, así que el aviso va en los dos idiomas.
export default function NotFound() {
  return (
    <PageHero photoKey="atardecer-bahia" lang="es" kicker="404" title="Esta playa no está en el mapa" lead="La página que buscas no existe o cambió de lugar. · This page doesn’t exist or has moved.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn">
          Volver al inicio
        </Link>
        <Link href="/en" lang="en" className="btn-ghost text-white">
          English site
        </Link>
      </div>
    </PageHero>
  );
}
