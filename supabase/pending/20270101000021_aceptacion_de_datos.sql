-- T35 · Aceptación del aviso de privacidad y autorización de datos personales (Ley 1581 de 2012).
--
-- - Se guarda UNA fila por persona y versión del texto: quién aceptó, cuál versión y cuándo. Es la prueba de la autorización.
-- - La tabla no tiene permisos ni políticas: solo se toca desde las funciones de abajo.
-- - INTERRUPTOR: la exigencia nace APAGADA (platform_settings.data_consent_required = false). Mientras esté apagada
--   nadie queda bloqueado. Solo la administración nacional la enciende, cuando el texto esté revisado por la parte jurídica.
-- - Si cambia el texto se sube la versión en la aplicación y todas las personas vuelven a aceptar.

insert into public.platform_settings (key, value_bool) values ('data_consent_required', false)
on conflict (key) do nothing;

create table if not exists public.data_consents (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  version text not null check (version ~ '^[a-z0-9._-]{3,60}$'),
  accepted_at timestamptz not null default now(),
  unique (user_id, version)
);

alter table public.data_consents enable row level security;
revoke all on public.data_consents from anon, authenticated;

-- ¿Se exige la aceptación y yo ya acepté esta versión?
create or replace function public.get_my_data_consent(p_version text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_required boolean;
begin
  if v_uid is null then
    return jsonb_build_object('required', false, 'accepted', false);
  end if;
  v_required := coalesce((select value_bool from public.platform_settings where key = 'data_consent_required'), false);
  return jsonb_build_object(
    'required', v_required,
    'accepted', exists (select 1 from public.data_consents c where c.user_id = v_uid and c.version = p_version)
  );
end;
$function$;

-- Acepto la versión indicada (idempotente).
create or replace function public.accept_my_data_consent(p_version text)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Debes iniciar sesión.' using errcode = '42501';
  end if;
  if p_version is null or p_version !~ '^[a-z0-9._-]{3,60}$' then
    raise exception 'Versión del texto no válida.' using errcode = '22023';
  end if;
  insert into public.data_consents (user_id, version) values (v_uid, p_version)
  on conflict (user_id, version) do nothing;
end;
$function$;

-- Enciende o apaga la exigencia. Solo la administración nacional.
create or replace function public.set_data_consent_required(p_required boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null or not public.has_role('national_admin') then
    raise exception 'Solo la administración nacional puede cambiar este ajuste.' using errcode = '42501';
  end if;
  update public.platform_settings
     set value_bool = coalesce(p_required, false), updated_by = v_uid, updated_at = now()
   where key = 'data_consent_required';
  return coalesce(p_required, false);
end;
$function$;

-- Cuántas personas han aceptado la versión (para la administración nacional).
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
    'required', coalesce((select value_bool from public.platform_settings where key = 'data_consent_required'), false),
    'accepted', (select count(*) from public.data_consents c where c.version = p_version),
    'people', (select count(*) from auth.users)
  );
end;
$function$;

revoke all on function public.get_my_data_consent(text) from public, anon;
revoke all on function public.accept_my_data_consent(text) from public, anon;
revoke all on function public.set_data_consent_required(boolean) from public, anon;
revoke all on function public.get_data_consent_summary(text) from public, anon;
grant execute on function public.get_my_data_consent(text) to authenticated;
grant execute on function public.accept_my_data_consent(text) to authenticated;
grant execute on function public.set_data_consent_required(boolean) to authenticated;
grant execute on function public.get_data_consent_summary(text) to authenticated;
