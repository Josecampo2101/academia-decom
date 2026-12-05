-- T35 · La aceptación del aviso de datos ahora es explícita: casilla al crear la cuenta (y ventana opcional con el aviso).
--
-- Cambio respecto a la migración 22: ya no se registra la aceptación de forma automática para todo usuario nuevo.
-- El formulario de /activar envía en los metadatos del registro la versión del aviso que la persona aceptó
-- (data_consent_version) y el disparador guarda la prueba SOLO si esa versión viene y tiene un formato válido.
-- Un usuario creado de otra forma (por ejemplo desde el panel de Supabase) no genera aceptación.
--
-- - No hay versión escrita aquí: la que acepta la persona es la que muestra el formulario (CONSENT_VERSION).
-- - Si algo fallara al guardar, NO se bloquea el registro.

create or replace function public.record_signup_data_consent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_version text := new.raw_user_meta_data ->> 'data_consent_version';
begin
  if v_version is not null and v_version ~ '^[a-z0-9._-]{3,60}$' then
    insert into public.data_consents (user_id, version)
    values (new.id, v_version)
    on conflict (user_id, version) do nothing;
  end if;
  return new;
exception when others then
  return new;
end;
$function$;

revoke all on function public.record_signup_data_consent() from public, anon, authenticated;
