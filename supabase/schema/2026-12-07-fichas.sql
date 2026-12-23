-- ============================================================================
-- Fichas: slug, ref_code, descripciones por idioma, créditos de fotos, verificación
-- y enlaces a la página del lugar en cada plataforma de reserva.
-- Plan: docs/datos/plan-de-fichas.md, sección 3. Es la sección 7 de vps-schema.sql,
-- copiada aquí para aplicarla sola sobre la base que ya está en el VPS.
--
-- Idempotente y en una sola transacción. Correr como supabase_admin:
--   ssh root@72.60.173.175 'cd /opt/vallarta-backend && docker compose exec -T db \
--     psql -U supabase_admin -d postgres -v ON_ERROR_STOP=1' < supabase/schema/2026-12-07-fichas.sql
-- ============================================================================

BEGIN;
SET LOCAL client_min_messages = warning;

-- ── 7.1 Columnas nuevas de listings ─────────────────────────────────────────
ALTER TABLE public.listings
  ADD COLUMN IF NOT EXISTS slug             text,                     -- URL estable: /lugar/<slug>
  ADD COLUMN IF NOT EXISTS ref_code         text,                     -- VM-H001: va en el sid de cada clic y en el WhatsApp
  ADD COLUMN IF NOT EXISTS description_es   text,
  ADD COLUMN IF NOT EXISTS description_en   text,                     -- description queda para la app actual
  ADD COLUMN IF NOT EXISTS photo_credits    jsonb   DEFAULT '[]'::jsonb,  -- [{url, author, license, source}]
  ADD COLUMN IF NOT EXISTS content_verified boolean DEFAULT false,    -- corroborada en el navegador
  ADD COLUMN IF NOT EXISTS verified_at      date,
  ADD COLUMN IF NOT EXISTS operator         text,                     -- tours y yates: quién lo opera
  ADD COLUMN IF NOT EXISTS facebook         text;                     -- página oficial (URL)

-- "Zona Romántica & Café" → "zona-romantica-y-cafe". Igual que slugify() de web/lib/text.ts.
CREATE OR REPLACE FUNCTION public.listing_slugify(value text)
RETURNS text
LANGUAGE sql IMMUTABLE
AS $$
  SELECT trim(BOTH '-' FROM regexp_replace(
    replace(lower(translate(coalesce(value, ''),
      'ÁÀÄÂÃÉÈËÊÍÌÏÎÓÒÖÔÕÚÙÜÛÑÇáàäâãéèëêíìïîóòöôõúùüûñç',
      'AAAAAEEEEIIIIOOOOOUUUUNCaaaaaeeeeiiiiooooouuuunc')), '&', ' y '),
    '[^a-z0-9]+', '-', 'g'));
$$;

-- Letra de cada categoría en el ref_code.
CREATE OR REPLACE FUNCTION public.listing_ref_prefix(cat text)
RETURNS text
LANGUAGE sql IMMUTABLE
AS $$
  SELECT CASE cat
    WHEN 'Hotels'            THEN 'H'
    WHEN 'Activities'        THEN 'T'
    WHEN 'Yacht Rentals'     THEN 'Y'
    WHEN 'Beaches'           THEN 'P'
    WHEN 'Restaurants'       THEN 'R'
    WHEN 'Bars & Nightlife'  THEN 'B'
    WHEN 'Spas & Wellness'   THEN 'S'
    WHEN 'Shopping'          THEN 'C'
    WHEN 'Car & Moto Rental' THEN 'A'
    ELSE 'X'
  END;
$$;

-- Slugs de las filas que ya existen: el mismo cálculo que hacía web/lib/data.ts (por id, abiertas
-- primero; si choca, con la zona; si vuelve a chocar, con el id), para que ninguna URL publicada cambie.
DO $$
DECLARE
  r record;
  s text;
BEGIN
  FOR r IN SELECT id, name, neighborhood FROM public.listings WHERE slug IS NULL
           ORDER BY coalesce(is_open, true) DESC, id LOOP
    s := nullif(public.listing_slugify(r.name), '');
    IF s IS NULL THEN s := left(r.id::text, 8); END IF;
    IF EXISTS (SELECT 1 FROM public.listings WHERE slug = s) THEN
      s := public.listing_slugify(r.name || ' ' || coalesce(r.neighborhood, ''));
    END IF;
    IF EXISTS (SELECT 1 FROM public.listings WHERE slug = s) THEN
      s := s || '-' || left(r.id::text, 6);
    END IF;
    UPDATE public.listings SET slug = s WHERE id = r.id;
  END LOOP;
END $$;

-- ref_code de las que ya existen: por categoría, en orden de alta.
WITH numbered AS (
  SELECT id, public.listing_ref_prefix(category) AS prefix,
         row_number() OVER (PARTITION BY public.listing_ref_prefix(category) ORDER BY created_at, id) AS n
  FROM public.listings
  WHERE ref_code IS NULL
), offsets AS (
  SELECT substring(ref_code FROM 4 FOR 1) AS prefix, max(substring(ref_code FROM 5)::int) AS max_n
  FROM public.listings
  WHERE ref_code IS NOT NULL
  GROUP BY 1
)
UPDATE public.listings l
SET ref_code = 'VM-' || n.prefix || lpad((n.n + coalesce(o.max_n, 0))::text, 3, '0')
FROM numbered n
LEFT JOIN offsets o ON o.prefix = n.prefix
WHERE l.id = n.id;

CREATE UNIQUE INDEX IF NOT EXISTS listings_slug_key     ON public.listings (slug);
CREATE UNIQUE INDEX IF NOT EXISTS listings_ref_code_key ON public.listings (ref_code);
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'listings_slug_format') THEN
    ALTER TABLE public.listings ADD CONSTRAINT listings_slug_format
      CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'listings_ref_code_format') THEN
    ALTER TABLE public.listings ADD CONSTRAINT listings_ref_code_format
      CHECK (ref_code ~ '^VM-[A-Z][0-9]{3,}$');
  END IF;
END $$;

-- Altas nuevas (panel, scripts): si no traen slug o ref_code, se ponen solos.
CREATE OR REPLACE FUNCTION public.listings_fill_codes()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  prefix text := public.listing_ref_prefix(NEW.category);
  base text;
  candidate text;
  n int := 1;
BEGIN
  IF coalesce(NEW.ref_code, '') = '' THEN
    SELECT 'VM-' || prefix || lpad((coalesce(max(substring(ref_code FROM 5)::int), 0) + 1)::text, 3, '0')
      INTO NEW.ref_code
      FROM public.listings
      WHERE ref_code LIKE 'VM-' || prefix || '%';
  END IF;
  IF coalesce(NEW.slug, '') = '' THEN
    base := coalesce(nullif(public.listing_slugify(NEW.name), ''), left(NEW.id::text, 8));
    candidate := base;
    IF EXISTS (SELECT 1 FROM public.listings WHERE slug = candidate AND id <> NEW.id) THEN
      candidate := public.listing_slugify(NEW.name || ' ' || coalesce(NEW.neighborhood, ''));
    END IF;
    WHILE EXISTS (SELECT 1 FROM public.listings WHERE slug = candidate AND id <> NEW.id) LOOP
      n := n + 1;
      candidate := base || '-' || n;
    END LOOP;
    NEW.slug := candidate;
  END IF;
  RETURN NEW;
END;
$$;

-- Corre antes que protect_listing_columns (los triggers van en orden alfabético).
DROP TRIGGER IF EXISTS listings_fill_codes ON public.listings;
CREATE TRIGGER listings_fill_codes BEFORE INSERT OR UPDATE ON public.listings
  FOR EACH ROW EXECUTE FUNCTION public.listings_fill_codes();

-- Los dueños tampoco cambian slug, ref_code ni la verificación.
CREATE OR REPLACE FUNCTION public.protect_listing_columns()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF coalesce(auth.jwt() ->> 'role', '') = 'authenticated' AND NOT public.is_admin() THEN
    NEW.id               := OLD.id;
    NEW.is_featured      := OLD.is_featured;
    NEW.is_premium       := OLD.is_premium;
    NEW.created_at       := OLD.created_at;
    NEW.slug             := OLD.slug;
    NEW.ref_code         := OLD.ref_code;
    NEW.content_verified := OLD.content_verified;
    NEW.verified_at      := OLD.verified_at;
    IF coalesce(current_setting('vallarta.recalculating_rating', true), '') <> 'on' THEN
      NEW.rating       := OLD.rating;
      NEW.review_count := OLD.review_count;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.protect_listing_columns() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.listings_fill_codes()     FROM PUBLIC, anon, authenticated;

-- ── 7.2 listing_links: la página del lugar en cada plataforma ───────────────
-- URL limpia, sin parámetros de afiliado: /ir/<slug>/<plataforma> pone la plantilla al redirigir.
CREATE TABLE IF NOT EXISTS public.listing_links (
  listing_id uuid NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  platform   text NOT NULL,
  url        text NOT NULL,
  checked_at date DEFAULT current_date,  -- día en que se abrió en el navegador y era el lugar
  notes      text,
  PRIMARY KEY (listing_id, platform)
);
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'listing_links_platform_check') THEN
    ALTER TABLE public.listing_links ADD CONSTRAINT listing_links_platform_check
      CHECK (platform IN ('booking', 'expedia', 'hotelscom', 'vrbo', 'civitatis', 'getyourguide', 'viator', 'discovercars'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'listing_links_url_check') THEN
    ALTER TABLE public.listing_links ADD CONSTRAINT listing_links_url_check
      CHECK (url ~ '^https://[^?#]+$');
  END IF;
END $$;

-- Regla de Booking (prohíbe contenido de alcohol): solo en hoteles. Y si cambia la URL sin fecha
-- nueva, la fecha de comprobación es hoy.
CREATE OR REPLACE FUNCTION public.listing_links_check()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.platform = 'booking'
     AND (SELECT category FROM public.listings WHERE id = NEW.listing_id) IS DISTINCT FROM 'Hotels' THEN
    RAISE EXCEPTION 'Booking solo va en hoteles (listing %)', NEW.listing_id;
  END IF;
  IF TG_OP = 'UPDATE' AND NEW.url IS DISTINCT FROM OLD.url AND NEW.checked_at IS NOT DISTINCT FROM OLD.checked_at THEN
    NEW.checked_at := current_date;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.listing_links_check() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS listing_links_check ON public.listing_links;
CREATE TRIGGER listing_links_check BEFORE INSERT OR UPDATE ON public.listing_links
  FOR EACH ROW EXECUTE FUNCTION public.listing_links_check();

-- Lectura pública (la web las lee con la llave anon); escribe el admin (panel) y service_role (scripts).
ALTER TABLE public.listing_links ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Listing links are public"     ON public.listing_links;
DROP POLICY IF EXISTS "Admin writes listing links"   ON public.listing_links;
CREATE POLICY "Listing links are public" ON public.listing_links
  FOR SELECT USING (true);
CREATE POLICY "Admin writes listing links" ON public.listing_links
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

REVOKE ALL ON TABLE public.listing_links FROM anon, authenticated;
GRANT SELECT ON public.listing_links TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.listing_links TO authenticated;
GRANT ALL ON TABLE public.listing_links TO service_role;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'postgres') THEN
    GRANT ALL ON TABLE public.listing_links TO postgres;
  END IF;
END $$;

NOTIFY pgrst, 'reload schema';

COMMIT;
