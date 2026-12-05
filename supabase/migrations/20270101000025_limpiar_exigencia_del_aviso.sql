-- T35 · Limpieza tras quitar la pantalla de aceptación del panel (la aceptación ahora es una casilla al crear la cuenta).
-- Ya nadie llama a estas tres funciones ni lee el interruptor de «exigir»: se eliminan para no dejar superficie abierta sin uso.
-- Se conserva data_consents (la prueba de aceptación) y get_data_consent_summary (el conteo del panel de uso), sin el campo `required`.

drop function if exists public.get_my_data_consent(text);
drop function if exists public.accept_my_data_consent(text);
drop function if exists public.set_data_consent_required(boolean);

create or replace function public.get_data_consent_summary(p_version text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
begin
  if (select auth.uid()) is null or not public.has_role('national_admin') then
    raise exception 'Solo la administración nacional puede ver este resumen.' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'accepted', (select count(*) from public.data_consents c where c.version = p_version),
    'people', (select count(*) from auth.users)
  );
end;
$function$;

revoke all on function public.get_data_consent_summary(text) from public, anon;
grant execute on function public.get_data_consent_summary(text) to authenticated;

delete from public.platform_settings where key = 'data_consent_required';
