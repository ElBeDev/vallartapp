# VallartApp

Monorepo de la guía de la Bahía de Banderas: la app iOS, el panel que la alimenta y el sitio público, todos sobre la misma base: un backend propio compatible con Supabase. Todo corre en un VPS desde el 23 dic 2026.

```
ios/         App iOS (SwiftUI + Supabase) — en App Store
web-admin/   Panel Next.js — también sirve privacidad, términos y soporte de la app
web/         Sitio público "Vallarta Mágico" (Next.js) — la guía para Google
supabase/    Migraciones, función de push y seed
docs/        Documentación
```

**Todo el registro del proyecto (piezas, páginas, decisiones, pendientes) está en [`docs/PROYECTO.md`](docs/PROYECTO.md).**

```bash
cd web && npm install && npm run dev         # sitio público, puerto 3001
cd web-admin && npm install && npm run dev   # panel, puerto 3000
open ios/VallartApp.xcodeproj                # app
```
