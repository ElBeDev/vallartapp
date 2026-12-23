-- ============================================================================
-- Eventos: slug estable, textos en inglés y verificación (como las fichas).
-- Es la sección 8 de vps-schema.sql, copiada aquí para aplicarla sola sobre la
-- base que ya está en el VPS. Los eventos se cargan desde data/eventos/ con
-- web-admin/scripts/cargar_eventos.mjs (upsert por slug).
--
-- Idempotente y en una sola transacción. Correr como supabase_admin:
--   ssh root@72.60.173.175 'cd /opt/vallarta-backend && docker compose exec -T db \
--     psql -U supabase_admin -d postgres -v ON_ERROR_STOP=1' < supabase/schema/2026-12-10-eventos.sql
-- ============================================================================

BEGIN;
SET LOCAL client_min_messages = warning;

ALTER TABLE public.events
  ADD COLUMN IF NOT EXISTS slug                text,     -- URL estable: /eventos/<slug>. Sin él, la web lo saca del título
  -- Como en listings: title, description y recurrence_label son los que lee la app actual (en inglés);
  -- la web usa *_es y *_en, y si faltan, esos.
  ADD COLUMN IF NOT EXISTS title_es            text,
  ADD COLUMN IF NOT EXISTS title_en            text,
  ADD COLUMN IF NOT EXISTS description_es      text,
  ADD COLUMN IF NOT EXISTS description_en      text,
  ADD COLUMN IF NOT EXISTS recurrence_label_es text,
  ADD COLUMN IF NOT EXISTS recurrence_label_en text,
  ADD COLUMN IF NOT EXISTS verified_at         date;     -- corroborado en la fuente oficial, en el navegador

CREATE UNIQUE INDEX IF NOT EXISTS events_slug_key ON public.events (slug) WHERE slug IS NOT NULL;

-- Los eventos ocultos (is_public = false) solo los ve el admin (la app los mostraba).
DROP POLICY IF EXISTS "Events are public" ON public.events;
CREATE POLICY "Events are public" ON public.events
  FOR SELECT USING (is_public IS NOT FALSE OR public.is_admin());

COMMIT;
