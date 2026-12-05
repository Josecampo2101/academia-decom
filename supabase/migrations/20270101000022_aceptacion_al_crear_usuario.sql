-- T35 · La aceptación del aviso de datos queda registrada automáticamente al crearse el usuario.
--
-- Decisión del responsable (validada con la parte jurídica): quien crea su cuenta en /activar acepta el aviso de privacidad
-- y la autorización de datos; el formulario se lo dice justo encima del botón. Aquí solo se deja la PRUEBA: una fila en
-- data_consents (quién, qué versión y cuándo) en el mismo instante en que se crea el usuario en auth.users.
--
-- - La versión debe coincidir con CONSENT_VERSION de lib/consent/notice.mjs (hay una prueba automática que lo vigila).
--   Si el texto cambia, una migración nueva actualiza esta función y se sube CONSENT_VERSION.
-- - Si por cualquier razón no se pudiera guardar, NO se bloquea el registro: la persona simplemente verá la pantalla
--   de aceptación la próxima vez que la exigencia esté encendida.
-- - Las cuentas que ya existen no se tocan: siguen aceptando desde la pantalla del aviso.

create or replace function public.record_signup_data_consent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.data_consents (user_id, version)
  values (new.id, '2026-12-05')
  on conflict (user_id, version) do nothing;
  return new;
exception when others then
  return new;
end;
$function$;

revoke all on function public.record_signup_data_consent() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_consent on auth.users;
create trigger on_auth_user_created_consent
  after insert on auth.users
  for each row execute function public.record_signup_data_consent();
