import path from 'node:path';
import type { NextConfig } from 'next';
import anchos from './lib/anchos.json';

const nextConfig: NextConfig = {
  // El repo tiene varias apps con su propio package-lock.json (web/, web-admin/): sin esto Turbopack
  // toma la raíz del repo como raíz del proyecto.
  turbopack: { root: path.resolve(__dirname) },
  // app/[lang] es el layout raíz (español e inglés): la 404 global se arma aparte (app/global-not-found.tsx).
  // optimisticRouting apagado: Next adivina la forma de una ruta por su URL y aquí proxy.ts las reescribe. Desde la
  // portada en español, el botón EN (/en) le enseñaba que "/algo" es una portada y pedía /rutas, /creditos,
  // /privacidad y /para-negocios sin parar, con 404 (25 dic 2026).
  experimental: { globalNotFound: true, optimisticRouting: false },
  // Las fotos ya vienen hechas en estos tamaños (scripts/hacer-fotos.mjs): el servidor no achica nada. Las de la base se usan
  // como <img>. Con el optimizador de Next la memoria pasaba del tope y la web se reiniciaba (28 dic 2026).
  images: { loader: 'custom', loaderFile: './lib/cargar-foto.ts', imageSizes: anchos.filter((a) => a < 640), deviceSizes: anchos.filter((a) => a >= 640) },
  // Eventos que cambiaron de dirección y que Google todavía visita. Solo si es el mismo evento.
  async redirects() {
    return [
      { source: '/eventos/thursday-night-art-walk', destination: '/eventos/art-walk-puerto-vallarta-2026-2027', permanent: true },
      { source: '/en/events/thursday-night-art-walk', destination: '/en/events/art-walk-puerto-vallarta-2026-2027', permanent: true },
    ];
  },
  // Mismo archivo en AVIF, que pesa la mitad, para el navegador que lo entiende. Los demás se quedan con el .webp.
  async rewrites() {
    const avif = { source: '/fotos-web/:foto(.+)\\.webp', has: [{ type: 'header' as const, key: 'accept', value: '.*image/avif.*' }], destination: '/fotos-web/:foto.avif' };
    return { beforeFiles: [avif], afterFiles: [], fallback: [] };
  },
  async headers() {
    return ['/fotos/:path*', '/fotos-web/:path*'].map((source) => ({ source, headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }, ...(source.startsWith('/fotos-web') ? [{ key: 'Vary', value: 'Accept' }] : [])] }));
  },
};

export default nextConfig;
