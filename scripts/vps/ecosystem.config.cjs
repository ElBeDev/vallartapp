// PM2 en el VPS: copia de /var/www/vallarta/ecosystem.config.cjs (docs/infra/vps.md).
// Las variables las lee Next.js de .env.production.local, que en cada versión es un enlace a
// /etc/vallarta/<app>.env. Las dos apps escuchan solo en 127.0.0.1: desde fuera se entra por Caddy.
module.exports = {
  apps: [
    {
      name: 'vallarta-web',
      cwd: '/var/www/vallarta/web',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3010 -H 127.0.0.1',
      // max-old-space-size: sin tope, Node deja crecer la memoria antes de limpiar y PM2 lo reiniciaba al pasar de
      // 700 MB, casi a diario; en esos segundos la gente veía un 502 (25 dic 2026). Mismo valor que Valle.
      env: { NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1', NODE_OPTIONS: '--max-old-space-size=384' },
      max_memory_restart: '700M',
      time: true,
    },
    {
      name: 'vallarta-panel',
      cwd: '/var/www/vallarta/panel',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3011 -H 127.0.0.1',
      env: { NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' },
      max_memory_restart: '500M',
      time: true,
    },
    {
      // Avisos push (reemplaza la Edge Function de Supabase). Ver scripts/vps/push/server.mjs.
      name: 'vallarta-push',
      cwd: '/var/www/vallarta/push',
      script: 'server.mjs',
      env: { NODE_ENV: 'production' },
      max_memory_restart: '150M',
      time: true,
    },
  ],
};
