import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // El repo tiene varias apps con su propio package-lock.json (web/, web-admin/): sin esto Turbopack
  // toma la raíz del repo como raíz del proyecto.
  turbopack: { root: path.resolve(__dirname) },
  // app/[lang] es el layout raíz (español e inglés): la 404 global se arma aparte (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  images: {
    // Las fotos locales (public/fotos) pasan por el optimizador; las de la base se usan como <img>.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [{ source: '/fotos/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] }];
  },
};

export default nextConfig;
