import Link from 'next/link';
import { PageHero } from '@/components/PageHero';

export default function NotFound() {
  return (
    <PageHero photoKey="atardecer-bahia" kicker="404" title="Esta playa no está en el mapa" lead="La página que buscas no existe o cambió de lugar.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn">
          Volver al inicio
        </Link>
        <Link href="/destinos" className="btn-ghost text-white">
          Ver destinos
        </Link>
      </div>
    </PageHero>
  );
}
