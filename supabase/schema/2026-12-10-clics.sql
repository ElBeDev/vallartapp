-- ============================================================================
-- Clics de salida de la web: cada botón de /ir/<lugar>/<canal>, /ir/x/<clave> y el
-- buscador /reservar deja un renglón aquí (web/lib/clics.ts). Así se sabe qué fichas,
-- páginas y plataformas mandan gente a reservar. La web solo puede INSERTAR (llave anon);
-- leer es solo de admins (panel, Clics) y del service role.
-- Es la sección 9 de vps-schema.sql, copiada para aplicarla sola. Idempotente:
--   ssh root@72.60.173.175 'cd /opt/vallarta-backend && docker compose exec -T db \
--     psql -U supabase_admin -d postgres -v ON_ERROR_STOP=1' < supabase/schema/2026-12-10-clics.sql
-- ============================================================================

BEGIN;
SET LOCAL client_min_messages = warning;

CREATE TABLE IF NOT EXISTS public.clicks (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  kind       text NOT NULL CHECK (kind IN ('lugar', 'enlace', 'buscador')),
  target     text NOT NULL CHECK (length(target) BETWEEN 1 AND 120),  -- slug del lugar, clave del enlace o destino del buscador
  channel    text CHECK (length(channel) <= 40),                      -- booking, viator, whatsapp, web… (o la plataforma del enlace)
  ref_code   text CHECK (length(ref_code) <= 20),                     -- VM-H001 (solo lugares)
  src        text CHECK (length(src) <= 80),                          -- página de donde salió el clic
  lang       text CHECK (lang IN ('es', 'en'))
);
CREATE INDEX IF NOT EXISTS idx_clicks_created_at ON public.clicks (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_clicks_target     ON public.clicks (kind, target);

ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;
GRANT INSERT ON public.clicks TO anon, authenticated;
GRANT SELECT ON public.clicks TO authenticated;
REVOKE UPDATE, DELETE ON public.clicks FROM anon, authenticated;

DROP POLICY IF EXISTS clicks_insert ON public.clicks;
CREATE POLICY clicks_insert ON public.clicks FOR INSERT TO anon, authenticated WITH CHECK (created_at > now() - interval '1 minute');
DROP POLICY IF EXISTS clicks_admin_read ON public.clicks;
CREATE POLICY clicks_admin_read ON public.clicks FOR SELECT TO authenticated USING (public.is_admin());

GRANT ALL ON TABLE public.clicks TO service_role;

COMMIT;
