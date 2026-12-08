import type { Metadata } from 'next';
import Link from 'next/link';
import { display, sans } from './fonts';
import { Logo } from '@/components/Logo';
import './globals.css';

// 404 de URLs que no coinciden con ninguna ruta: con el layout en app/[lang] no hay un layout raíz
// desde el cual armarla. Sin encabezado ni datos, el aviso en los dos idiomas.
export const metadata: Metadata = { title: 'Página no encontrada · Page not found' };

export default function GlobalNotFound() {
  return (
    <html lang="es-MX" className={`${display.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col items-center justify-center bg-arena px-5 text-center">
        <Logo />
        <h1 className="mt-10 text-4xl font-extrabold">Esta playa no está en el mapa</h1>
        <p className="mt-3 text-tinta" lang="en">
          We couldn’t find this page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Ir al inicio
          </Link>
          <Link href="/en" lang="en" className="btn-ghost">
            English site
          </Link>
        </div>
      </body>
    </html>
  );
}
