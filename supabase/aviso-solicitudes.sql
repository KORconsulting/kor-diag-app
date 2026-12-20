-- Ejecutar una vez en el SQL Editor de Supabase.
-- Reemplaza TU_AVISO_SECRET por el mismo valor que pusiste en el secret AVISO_SECRET.
-- No pegues aquí la clave de Resend.

create extension if not exists pg_net;

create or replace function notify_solicitud()
returns trigger
language plpgsql
security definer
as $$
begin
  perform net.http_post(
    url := 'https://okgfgkegeurtssyrgbxk.supabase.co/functions/v1/notify-solicitud',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-aviso-secret', 'TU_AVISO_SECRET'
    ),
    body := jsonb_build_object('record', row_to_json(new)::jsonb)
  );
  return new;
end;
$$;

drop trigger if exists solicitud_aviso on solicitudes;
create trigger solicitud_aviso
  after insert on solicitudes
  for each row execute function notify_solicitud();
