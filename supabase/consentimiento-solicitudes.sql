-- Registro de aceptación de términos y de política de privacidad.
-- Ejecutar UNA vez en el SQL Editor de Supabase, ANTES de publicar el cambio de taller.html.
-- Si no se ejecuta primero, el formulario de talleres dejará de guardar solicitudes.
-- No contiene claves. Es seguro de ejecutar más de una vez.

alter table public.solicitudes
  add column if not exists acepta_terminos boolean,
  add column if not exists acepta_privacidad boolean,
  add column if not exists version_textos text,
  add column if not exists pagina text,
  add column if not exists user_agent text;

-- Cada solicitud nueva debe traer las dos aceptaciones en verdadero.
-- "not valid" evita revisar filas antiguas que no tienen estos campos.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'solicitudes_aceptacion_chk') then
    alter table public.solicitudes
      add constraint solicitudes_aceptacion_chk
      check (acepta_terminos is true and acepta_privacidad is true) not valid;
  end if;
end $$;
