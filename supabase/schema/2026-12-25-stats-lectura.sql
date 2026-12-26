-- Usuario de solo lectura para el panel de todos los sitios (Turismo/panel, https://stats.elbedev.cloud): solo ve "clicks".
-- Aplicado el 25 dic 2026. Lo crea Turismo/panel/scripts/servidor/preparar.sh, que también pone la contraseña; aquí no va.
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'stats_lectura') then create role stats_lectura login connection limit 3; end if;
end $$;
alter role stats_lectura set default_transaction_read_only = on;
grant usage on schema public to stats_lectura;
grant select on public.clicks to stats_lectura;
drop policy if exists clicks_stats_read on public.clicks;
create policy clicks_stats_read on public.clicks for select to stats_lectura using (true);
