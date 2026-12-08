-- ============================================================================
-- VallartApp — esquema completo de la base (Postgres de Supabase en el VPS)
-- ============================================================================
-- Reconstruido de supabase/seed.sql, supabase/migrations/*.sql, ios/VallartApp/WORKFLOW.md
-- (esquema original), el historial de git y el código de la app iOS, el panel (web-admin) y la web.
-- Ver docs/infra/backend-vps.md.
--
-- Requisitos: imagen oficial `supabase/postgres` con GoTrue y Storage ya arrancados
-- (esquemas `auth` y `storage` creados, roles anon/authenticated/service_role).
--
-- Se puede correr varias veces (idempotente) y va en una sola transacción.
-- Correr como superusuario (supabase_admin), porque crea políticas en storage.objects:
--   psql "postgresql://supabase_admin:...@127.0.0.1:54322/postgres" -v ON_ERROR_STOP=1 -f vps-schema.sql
--
-- Sin datos: lugares y eventos se cargan con web-admin/scripts. Solo se registra el admin del panel.
-- ============================================================================

BEGIN;
SET LOCAL client_min_messages = warning;  -- sin avisos de "ya existe" al repetir

-- ── 0. Comprobaciones ───────────────────────────────────────────────────────
DO $$
BEGIN
  IF to_regclass('auth.users') IS NULL THEN
    RAISE EXCEPTION 'Falta auth.users: arranca GoTrue antes de aplicar este esquema';
  END IF;
  IF to_regprocedure('auth.uid()') IS NULL OR to_regprocedure('auth.jwt()') IS NULL THEN
    RAISE EXCEPTION 'Faltan auth.uid() o auth.jwt(): las crean las migraciones de GoTrue';
  END IF;
  IF to_regclass('storage.buckets') IS NULL OR to_regclass('storage.objects') IS NULL THEN
    RAISE EXCEPTION 'Falta el esquema storage: arranca storage-api antes de aplicar este esquema';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon')
     OR NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated')
     OR NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') THEN
    RAISE EXCEPTION 'Faltan los roles anon / authenticated / service_role';
  END IF;
END $$;


-- ============================================================================
-- 1. TABLAS
-- ============================================================================

-- ── listings: lugares. App (ListingRepository), web (lib/data.ts), panel (ListingForm),
--    portal de negocios (BizListingForm, BizPhotosManager) y scripts seed*.mjs.
--    category = rawValue del enum de Swift ("Hotels", "Bars & Nightlife"…);
--    neighborhood = rawValue ("zonaRomantica") o nombre ("Zona Romántica").
CREATE TABLE IF NOT EXISTS public.listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.listings
  ADD COLUMN IF NOT EXISTS name             text NOT NULL,
  ADD COLUMN IF NOT EXISTS category         text NOT NULL,
  ADD COLUMN IF NOT EXISTS neighborhood     text NOT NULL,
  ADD COLUMN IF NOT EXISTS address          text,
  ADD COLUMN IF NOT EXISTS latitude         double precision,
  ADD COLUMN IF NOT EXISTS longitude        double precision,
  ADD COLUMN IF NOT EXISTS description      text,
  ADD COLUMN IF NOT EXISTS photos           text[]  DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS rating           double precision DEFAULT 0,
  ADD COLUMN IF NOT EXISTS review_count     integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS price_range      integer DEFAULT 2,      -- 0 gratis … 4 lujo
  ADD COLUMN IF NOT EXISTS phone            text,
  ADD COLUMN IF NOT EXISTS website          text,
  ADD COLUMN IF NOT EXISTS instagram        text,
  ADD COLUMN IF NOT EXISTS tags             text[]  DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_premium       boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_featured      boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_open          boolean DEFAULT true,
  ADD COLUMN IF NOT EXISTS open_hours       text,
  ADD COLUMN IF NOT EXISTS is_lgbt_friendly boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS created_at       timestamptz DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at       timestamptz DEFAULT now();  -- lo manda el panel

-- ── events: eventos. App (EventRepository), web (lib/data.ts), panel (EventForm).
CREATE TABLE IF NOT EXISTS public.events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.events
  ADD COLUMN IF NOT EXISTS title            text NOT NULL,
  ADD COLUMN IF NOT EXISTS description      text,
  ADD COLUMN IF NOT EXISTS neighborhood     text,
  ADD COLUMN IF NOT EXISTS address          text,
  ADD COLUMN IF NOT EXISTS latitude         double precision,
  ADD COLUMN IF NOT EXISTS longitude        double precision,
  ADD COLUMN IF NOT EXISTS start_date       timestamptz,
  ADD COLUMN IF NOT EXISTS end_date         timestamptz,
  ADD COLUMN IF NOT EXISTS is_public        boolean DEFAULT true,
  ADD COLUMN IF NOT EXISTS is_free          boolean DEFAULT true,
  ADD COLUMN IF NOT EXISTS ticket_price     double precision,
  ADD COLUMN IF NOT EXISTS ticket_url       text,
  ADD COLUMN IF NOT EXISTS photos           text[]  DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS tags             text[]  DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS organizer        text,
  ADD COLUMN IF NOT EXISTS phone            text,
  ADD COLUMN IF NOT EXISTS instagram        text,
  ADD COLUMN IF NOT EXISTS is_premium       boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_featured      boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_lgbt_friendly boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_recurring     boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS recurrence_label text,
  ADD COLUMN IF NOT EXISTS created_at       timestamptz DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at       timestamptz DEFAULT now();  -- lo manda el panel

-- ── profiles: un renglón por usuario. Lo crea la app (AuthService.ensureProfile, upsert),
--    no un trigger. Favoritos en saved_listing_ids; premium_* y is_business_owner solo los pone un admin.
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE
);
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS name               text,
  ADD COLUMN IF NOT EXISTS avatar_url         text,
  -- text[] y no uuid[]: la app guarda y compara UUID en mayúsculas (Swift uuidString);
  -- con uuid[] volverían en minúsculas y isSaved() fallaría.
  ADD COLUMN IF NOT EXISTS saved_listing_ids  text[]  DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS is_business_owner  boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_premium         boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS premium_tier       text,          -- user_explorer | user_explorer_yearly
  ADD COLUMN IF NOT EXISTS premium_started_at timestamptz,
  ADD COLUMN IF NOT EXISTS joined_at          timestamptz DEFAULT now(),  -- lo manda la app
  ADD COLUMN IF NOT EXISTS created_at         timestamptz DEFAULT now();

-- ── reviews: reseñas. App (ListingRepository.submitReview, Mis reseñas), portal de negocios.
CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.reviews
  ADD COLUMN IF NOT EXISTS listing_id    uuid NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS user_id       uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS author_name   text NOT NULL,
  ADD COLUMN IF NOT EXISTS author_avatar text DEFAULT 'person.circle.fill',
  ADD COLUMN IF NOT EXISTS rating        double precision NOT NULL CHECK (rating >= 0 AND rating <= 5),
  ADD COLUMN IF NOT EXISTS text          text NOT NULL,
  ADD COLUMN IF NOT EXISTS photos        text[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS created_at    timestamptz NOT NULL DEFAULT now();
-- El portal de negocios lee `comment`; es copia de `text` (solo lectura).
ALTER TABLE public.reviews
  ADD COLUMN IF NOT EXISTS comment text GENERATED ALWAYS AS ("text") STORED;

-- ── business_owners: cuentas del portal /business. Las da de alta un admin.
--    Columnas nuevas (plan, is_active, listing_id…) y las del esquema original
--    (listing_ids, subscription_*, verified_at) que aún lee la página de admin.
CREATE TABLE IF NOT EXISTS public.business_owners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.business_owners
  ADD COLUMN IF NOT EXISTS user_id             uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- free | biz_standard | biz_premium | biz_standard_yearly | biz_premium_yearly
  ADD COLUMN IF NOT EXISTS plan                text NOT NULL DEFAULT 'free',
  ADD COLUMN IF NOT EXISTS plan_started_at     timestamptz,
  ADD COLUMN IF NOT EXISTS is_active           boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS business_name       text,
  ADD COLUMN IF NOT EXISTS listing_id          uuid REFERENCES public.listings(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS listing_ids         uuid[] DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS subscription_tier   text DEFAULT 'free',
  ADD COLUMN IF NOT EXISTS subscription_status text DEFAULT 'active',
  ADD COLUMN IF NOT EXISTS verified_at         timestamptz,
  ADD COLUMN IF NOT EXISTS created_at          timestamptz NOT NULL DEFAULT now();

-- ── admin_users: correos con permiso de admin (is_admin()). Sin políticas: invisible para clientes.
CREATE TABLE IF NOT EXISTS public.admin_users (
  email text PRIMARY KEY
);
ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS created_at timestamptz DEFAULT now();

-- ── notifications: buzón de avisos de la app (PushNotificationService). Las escribe la
--    función send-push-notification con service role. user_id NULL = aviso para todos.
CREATE TABLE IF NOT EXISTS public.notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.notifications
  ADD COLUMN IF NOT EXISTS user_id    uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS title      text NOT NULL,
  ADD COLUMN IF NOT EXISTS body       text NOT NULL,
  ADD COLUMN IF NOT EXISTS type       text NOT NULL DEFAULT 'broadcast',  -- new_event | promo | review | broadcast
  ADD COLUMN IF NOT EXISTS listing_id uuid REFERENCES public.listings(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS event_id   uuid REFERENCES public.events(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS is_read    boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now();

-- ── device_tokens: tokens APNs. La app hace upsert con onConflict "user_id,token";
--    los leen send-push-notification y la página de avisos del panel (conteo).
CREATE TABLE IF NOT EXISTS public.device_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid()
);
ALTER TABLE public.device_tokens
  ADD COLUMN IF NOT EXISTS user_id    uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  ADD COLUMN IF NOT EXISTS token      text NOT NULL,
  ADD COLUMN IF NOT EXISTS platform   text NOT NULL DEFAULT 'ios',
  ADD COLUMN IF NOT EXISTS bundle_id  text,
  ADD COLUMN IF NOT EXISTS created_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();


-- ── Índices ─────────────────────────────────────────────────────────────────
CREATE UNIQUE INDEX IF NOT EXISTS business_owners_user_id_key     ON public.business_owners (user_id);
CREATE UNIQUE INDEX IF NOT EXISTS device_tokens_user_id_token_key ON public.device_tokens (user_id, token);
CREATE INDEX IF NOT EXISTS idx_business_owners_plan  ON public.business_owners (plan) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_profiles_is_premium   ON public.profiles (is_premium) WHERE is_premium = true;
CREATE INDEX IF NOT EXISTS idx_reviews_listing       ON public.reviews (listing_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_user          ON public.reviews (user_id);
CREATE INDEX IF NOT EXISTS idx_device_tokens_user    ON public.device_tokens (user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user    ON public.notifications (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_listings_category     ON public.listings (category);
CREATE INDEX IF NOT EXISTS idx_events_start_date     ON public.events (start_date);


-- ============================================================================
-- 2. FUNCIONES
-- ============================================================================

-- ¿El usuario de la sesión está en admin_users? (por el correo del JWT)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- ¿El usuario es dueño activo del lugar? (listing_id nuevo o listing_ids del esquema original)
CREATE OR REPLACE FUNCTION public.owns_listing(lid uuid)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.business_owners bo
    WHERE bo.user_id = auth.uid()
      AND coalesce(bo.is_active, true)
      AND (bo.listing_id = lid OR lid = ANY (coalesce(bo.listing_ids, '{}')))
  );
$$;

-- Los dueños editan datos y fotos de su lugar, no los campos de ranking.
-- Excepción: rating y review_count sí cambian dentro de recalculate_rating().
CREATE OR REPLACE FUNCTION public.protect_listing_columns()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF coalesce(auth.jwt() ->> 'role', '') = 'authenticated' AND NOT public.is_admin() THEN
    NEW.id          := OLD.id;
    NEW.is_featured := OLD.is_featured;
    NEW.is_premium  := OLD.is_premium;
    NEW.created_at  := OLD.created_at;
    IF coalesce(current_setting('vallarta.recalculating_rating', true), '') <> 'on' THEN
      NEW.rating       := OLD.rating;
      NEW.review_count := OLD.review_count;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- premium_* e is_business_owner solo los pone un admin.
CREATE OR REPLACE FUNCTION public.protect_profile_columns()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF coalesce(auth.jwt() ->> 'role', '') = 'authenticated' AND NOT public.is_admin() THEN
    IF TG_OP = 'INSERT' THEN
      NEW.is_business_owner  := false;
      NEW.is_premium         := false;
      NEW.premium_tier       := NULL;
      NEW.premium_started_at := NULL;
    ELSE
      NEW.is_business_owner  := OLD.is_business_owner;
      NEW.is_premium         := OLD.is_premium;
      NEW.premium_tier       := OLD.premium_tier;
      NEW.premium_started_at := OLD.premium_started_at;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- Borrar mi cuenta (App Store 5.1.1(v)). App: supabase.rpc("delete_my_account").
-- Las FK ya borran en cascada; los DELETE explícitos quedan por claridad.
CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  uid uuid := auth.uid();
BEGIN
  IF uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  DELETE FROM public.device_tokens   WHERE user_id = uid;
  DELETE FROM public.notifications   WHERE user_id = uid;
  DELETE FROM public.business_owners WHERE user_id = uid;
  DELETE FROM public.reviews         WHERE user_id = uid;
  DELETE FROM public.profiles        WHERE id = uid;

  DELETE FROM auth.users WHERE id = uid;
END;
$$;

-- Recalcula rating (promedio a 1 decimal) y review_count de un lugar con sus reseñas.
-- App: supabase.rpc("recalculate_rating", params: ["p_listing_id": …]) tras publicar una
-- reseña (hoy comentado en ListingRepository.swift). Ojo: reemplaza el rating sembrado.
CREATE OR REPLACE FUNCTION public.recalculate_rating(p_listing_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  PERFORM set_config('vallarta.recalculating_rating', 'on', true);

  UPDATE public.listings l
  SET rating       = coalesce(s.avg_rating, 0),
      review_count = s.total
  FROM (
    SELECT round(avg(r.rating)::numeric, 1)::double precision AS avg_rating,
           count(*)::integer                                   AS total
    FROM public.reviews r
    WHERE r.listing_id = p_listing_id
  ) s
  WHERE l.id = p_listing_id;

  PERFORM set_config('vallarta.recalculating_rating', 'off', true);
END;
$$;

-- Relación calculada para PostgREST: el panel pide business_owners?select=*,profiles(name,avatar_url)
-- y no hay FK directa entre las dos tablas (ambas apuntan a auth.users).
CREATE OR REPLACE FUNCTION public.profiles(public.business_owners)
RETURNS SETOF public.profiles
LANGUAGE sql STABLE
ROWS 1
AS $$
  SELECT * FROM public.profiles p WHERE p.id = $1.user_id;
$$;


-- ── Triggers ────────────────────────────────────────────────────────────────
DROP TRIGGER IF EXISTS protect_listing_columns ON public.listings;
CREATE TRIGGER protect_listing_columns BEFORE UPDATE ON public.listings
  FOR EACH ROW EXECUTE FUNCTION public.protect_listing_columns();

DROP TRIGGER IF EXISTS protect_profile_columns ON public.profiles;
CREATE TRIGGER protect_profile_columns BEFORE INSERT OR UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_columns();


-- ── Vista (migración 20260322). security_invoker: respeta el RLS de quien consulta.
DROP VIEW IF EXISTS public.business_owners_view;
CREATE VIEW public.business_owners_view
WITH (security_invoker = true) AS
  SELECT
    bo.*,
    p.name       AS owner_name,
    p.avatar_url,
    p.is_premium AS owner_is_explorer
  FROM public.business_owners bo
  LEFT JOIN public.profiles p ON p.id = bo.user_id;


-- ============================================================================
-- 3. RLS Y POLÍTICAS (intención final: migración 20261020_rls_hardening.sql)
-- ============================================================================
ALTER TABLE public.listings        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_owners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.device_tokens   ENABLE ROW LEVEL SECURITY;

-- listings: lectura pública; escribe el admin; el dueño actualiza su lugar.
DROP POLICY IF EXISTS "Public read listings"      ON public.listings;
DROP POLICY IF EXISTS "Listings are public"       ON public.listings;
DROP POLICY IF EXISTS "Admin writes listings"     ON public.listings;
DROP POLICY IF EXISTS "Owner updates own listing" ON public.listings;
CREATE POLICY "Listings are public" ON public.listings
  FOR SELECT USING (true);
CREATE POLICY "Admin writes listings" ON public.listings
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Owner updates own listing" ON public.listings
  FOR UPDATE TO authenticated USING (public.owns_listing(id)) WITH CHECK (public.owns_listing(id));

-- events: lectura pública; escribe el admin.
DROP POLICY IF EXISTS "Public read events"  ON public.events;
DROP POLICY IF EXISTS "Events are public"   ON public.events;
DROP POLICY IF EXISTS "Admin writes events" ON public.events;
CREATE POLICY "Events are public" ON public.events
  FOR SELECT USING (true);
CREATE POLICY "Admin writes events" ON public.events
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- reviews: lectura pública; cada quien escribe/edita/borra las suyas; el admin borra cualquiera.
DROP POLICY IF EXISTS "Public read reviews"           ON public.reviews;
DROP POLICY IF EXISTS "Auth users insert reviews"     ON public.reviews;
DROP POLICY IF EXISTS "Reviews are public"            ON public.reviews;
DROP POLICY IF EXISTS "Users write own reviews"       ON public.reviews;
DROP POLICY IF EXISTS "Users edit own reviews"        ON public.reviews;
DROP POLICY IF EXISTS "Users or admin delete reviews" ON public.reviews;
CREATE POLICY "Reviews are public" ON public.reviews
  FOR SELECT USING (true);
CREATE POLICY "Users write own reviews" ON public.reviews
  FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users edit own reviews" ON public.reviews
  FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users or admin delete reviews" ON public.reviews
  FOR DELETE TO authenticated USING (user_id = auth.uid() OR public.is_admin());

-- profiles: cada quien el suyo; el admin todos.
DROP POLICY IF EXISTS "Users manage own profile"   ON public.profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users read own profile"     ON public.profiles;
DROP POLICY IF EXISTS "Users create own profile"   ON public.profiles;
DROP POLICY IF EXISTS "Users update own profile"   ON public.profiles;
DROP POLICY IF EXISTS "Admin manages profiles"     ON public.profiles;
CREATE POLICY "Users read own profile" ON public.profiles
  FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY "Users create own profile" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (id = auth.uid());
CREATE POLICY "Users update own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY "Admin manages profiles" ON public.profiles
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- business_owners: el dueño lee su renglón; solo el admin escribe.
DROP POLICY IF EXISTS "Users read own business_owner" ON public.business_owners;
DROP POLICY IF EXISTS "Owner can read own record"     ON public.business_owners;
DROP POLICY IF EXISTS "Owner can update own record"   ON public.business_owners;
DROP POLICY IF EXISTS "Admin manages business owners" ON public.business_owners;
CREATE POLICY "Owner can read own record" ON public.business_owners
  FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Admin manages business owners" ON public.business_owners
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- admin_users: sin políticas a propósito.

-- notifications: el usuario lee las suyas y las generales y marca las suyas como leídas;
-- el admin todo. (Los avisos generales no se pueden marcar: son de todos.)
DROP POLICY IF EXISTS "User reads own and broadcast"         ON public.notifications;
DROP POLICY IF EXISTS "Users read own and broadcast"         ON public.notifications;
DROP POLICY IF EXISTS "Users mark own notifications read"    ON public.notifications;
DROP POLICY IF EXISTS "Admin manages notifications"          ON public.notifications;
CREATE POLICY "Users read own and broadcast" ON public.notifications
  FOR SELECT TO authenticated USING (user_id = auth.uid() OR user_id IS NULL);
CREATE POLICY "Users mark own notifications read" ON public.notifications
  FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Admin manages notifications" ON public.notifications
  FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- device_tokens: cada quien los suyos; el admin los lee (conteo en el panel).
DROP POLICY IF EXISTS "Users manage own device tokens" ON public.device_tokens;
DROP POLICY IF EXISTS "Admin reads device tokens"      ON public.device_tokens;
CREATE POLICY "Users manage own device tokens" ON public.device_tokens
  FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "Admin reads device tokens" ON public.device_tokens
  FOR SELECT TO authenticated USING (public.is_admin());


-- ============================================================================
-- 4. PERMISOS (RLS decide los renglones; esto decide las operaciones)
-- ============================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;

REVOKE ALL ON TABLE
  public.listings, public.events, public.profiles, public.reviews, public.business_owners,
  public.admin_users, public.notifications, public.device_tokens, public.business_owners_view
FROM anon, authenticated;

-- Sin sesión: solo leer lugares, eventos y reseñas (app sin cuenta y la web).
GRANT SELECT ON public.listings, public.events, public.reviews TO anon;

-- Con sesión: lo que permitan las políticas.
GRANT SELECT, INSERT, UPDATE, DELETE ON
  public.listings, public.events, public.profiles, public.reviews, public.business_owners,
  public.notifications, public.device_tokens
TO authenticated;
GRANT SELECT ON public.business_owners_view TO authenticated;

-- service_role (panel en servidor, scripts, función de avisos) y postgres: todo.
GRANT ALL ON TABLE
  public.listings, public.events, public.profiles, public.reviews, public.business_owners,
  public.admin_users, public.notifications, public.device_tokens, public.business_owners_view
TO service_role;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'postgres') THEN
    GRANT ALL ON TABLE
      public.listings, public.events, public.profiles, public.reviews, public.business_owners,
      public.admin_users, public.notifications, public.device_tokens, public.business_owners_view
    TO postgres;
  END IF;
END $$;

-- Funciones: se quita el EXECUTE por defecto y se da solo a quien lo usa.
REVOKE ALL ON FUNCTION public.is_admin()                        FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.owns_listing(uuid)                FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.protect_listing_columns()         FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.protect_profile_columns()         FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.delete_my_account()               FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.recalculate_rating(uuid)          FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.profiles(public.business_owners)  FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.is_admin()                       TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.owns_listing(uuid)               TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.delete_my_account()              TO authenticated;
GRANT EXECUTE ON FUNCTION public.recalculate_rating(uuid)         TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.profiles(public.business_owners) TO authenticated, service_role;


-- ============================================================================
-- 5. STORAGE
-- ============================================================================
-- listings: fotos de lugares y eventos (scripts, portal de negocios) y avatares (avatars/<uid>.jpg).
-- photos:   fotos que sube el admin desde el panel (ListingForm).
INSERT INTO storage.buckets (id, name, public) VALUES
  ('listings', 'listings', true),
  ('photos',   'photos',   true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Admin writes app buckets"         ON storage.objects;
DROP POLICY IF EXISTS "Users manage own avatar"          ON storage.objects;
DROP POLICY IF EXISTS "Owners upload own listing photos" ON storage.objects;

-- El admin sube, cambia y borra en los dos buckets.
CREATE POLICY "Admin writes app buckets" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id IN ('photos', 'listings') AND public.is_admin())
  WITH CHECK (bucket_id IN ('photos', 'listings') AND public.is_admin());

-- La app sube avatars/<uid>.jpg con upsert (select + insert + update) y lo borra al cerrar la cuenta.
CREATE POLICY "Users manage own avatar" ON storage.objects
  FOR ALL TO authenticated
  USING (bucket_id = 'listings' AND name = 'avatars/' || auth.uid()::text || '.jpg')
  WITH CHECK (bucket_id = 'listings' AND name = 'avatars/' || auth.uid()::text || '.jpg');

-- El portal de negocios sube listings/<listing_id>_<timestamp>_<rand>.<ext>.
CREATE POLICY "Owners upload own listing photos" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'listings'
    AND name LIKE 'listings/%\_%'
    AND public.owns_listing(
      CASE WHEN split_part(substr(name, 10), '_', 1) ~ '^[0-9a-f-]{36}$'
           THEN split_part(substr(name, 10), '_', 1)::uuid END
    )
  );


-- ============================================================================
-- 6. ADMIN DEL PANEL (no es dato de semilla: sin esto el panel no puede escribir)
-- ============================================================================
-- Para agregar otro: insert into public.admin_users(email) values ('...'); y ADMIN_EMAILS del panel.
INSERT INTO public.admin_users (email) VALUES ('elbedev90@gmail.com') ON CONFLICT DO NOTHING;


-- PostgREST vuelve a leer el esquema al confirmar.
NOTIFY pgrst, 'reload schema';

COMMIT;
