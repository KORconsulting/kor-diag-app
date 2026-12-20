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

-- Impide solo que llegue una aceptación marcada como falsa.
-- Vacío (null) se permite para que el formulario publicado hoy siga guardando.
-- El formulario nuevo siempre envía true.
alter table public.solicitudes drop constraint if exists solicitudes_aceptacion_chk;
alter table public.solicitudes
  add constraint solicitudes_aceptacion_chk
  check (acepta_terminos is not false and acepta_privacidad is not false);
