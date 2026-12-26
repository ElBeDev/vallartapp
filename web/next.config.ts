import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // El repo tiene varias apps con su propio package-lock.json (web/, web-admin/): sin esto Turbopack
  // toma la raíz del repo como raíz del proyecto.
  turbopack: { root: path.resolve(__dirname) },
  // app/[lang] es el layout raíz (español e inglés): la 404 global se arma aparte (app/global-not-found.tsx).
  // optimisticRouting apagado: Next adivina la forma de una ruta por su URL y aquí proxy.ts las reescribe. Desde la
  // portada en español, el botón EN (/en) le enseñaba que "/algo" es una portada y pedía /rutas, /creditos,
  // /privacidad y /para-negocios sin parar, con 404 (25 dic 2026).
  experimental: { globalNotFound: true, optimisticRouting: false },
  images: {
    // Las fotos locales (public/fotos) pasan por el optimizador; las de la base se usan como <img>.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  // Eventos que cambiaron de dirección y que Google todavía visita. Solo si es el mismo evento.
  async redirects() {
    return [
      { source: '/eventos/thursday-night-art-walk', destination: '/eventos/art-walk-puerto-vallarta-2026-2027', permanent: true },
      { source: '/en/events/thursday-night-art-walk', destination: '/en/events/art-walk-puerto-vallarta-2026-2027', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/fotos/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }];
  },
};

export default nextConfig;
