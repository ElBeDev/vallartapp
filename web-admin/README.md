# Panel de VallartApp

Next.js 16.1 + Supabase. Administra lugares, eventos, dueños de negocio y avisos push; tiene el portal de negocios (`/business`) y sirve las páginas legales que enlaza la app (`/privacy`, `/terms`, `/support`).

```bash
npm install
npm run dev     # http://localhost:3000
```

Variables en `.env.example`. Se publica en Vercel (proyecto `vallartapp`, Root Directory `web-admin`) con cada push a `main`.

`scripts/` tiene los seeds y utilidades de datos; se corren desde esta carpeta (`node scripts/seed.mjs`) porque usan este `node_modules` y este `.env.local`.

Registro completo del proyecto: [`../docs/PROYECTO.md`](../docs/PROYECTO.md).
