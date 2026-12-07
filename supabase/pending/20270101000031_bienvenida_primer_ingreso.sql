-- Migración 31 (T65): mensaje de bienvenida en el primer ingreso ("¡Bienvenido/Bienvenida, Juan!").
--
-- Qué hace:
--   1. Guarda si la persona es hombre o mujer (para decir "Bienvenido" o "Bienvenida"):
--      - invitation_requests.gender: lo pide el formulario de solicitud de ingreso.
--      - profiles.gender: se copia solo cuando la persona activa su cuenta.
--   2. profiles.welcomed_at: fecha en que la persona vio la bienvenida (sale una sola vez).
--   3. get_my_welcome(): datos para el saludo (primer nombre, sexo y congregación).
--   4. complete_my_welcome(p_gender): marca la bienvenida como vista; quien aún no tiene el dato
--      (cuentas creadas antes de este cambio) lo elige en la misma ventana.
--   5. set_my_gender(p_gender): para corregirlo después desde "Mi perfil".
--
-- No se reescriben las funciones de solicitud ni de activación: el dato se guarda al lado.
-- El navegador no puede escribir estas columnas directamente; solo con las funciones de arriba.
-- Dato autorizado por la persona responsable (decisión del 7 dic 2026).
-- Solo Staging hasta la orden "aplícalo en producción".

-- 1) Columnas -----------------------------------------------------------------------------------------
alter table public.profiles add column if not exists gender text;
alter table public.profiles add column if not exists welcomed_at timestamptz;
alter table public.invitation_requests add column if not exists gender text;

alter table public.profiles drop constraint if exists profiles_gender_check;
alter table public.profiles add constraint profiles_gender_check
  check (gender is null or gender in ('male', 'female'));

alter table public.invitation_requests drop constraint if exists invitation_requests_gender_check;
alter table public.invitation_requests add constraint invitation_requests_gender_check
  check (gender is null or gender in ('male', 'female'));

comment on column public.profiles.gender is 'T65: male = Bienvenido, female = Bienvenida.';
comment on column public.profiles.welcomed_at is 'T65: cuándo vio la bienvenida del primer ingreso.';

-- 2) Al activar la cuenta, el dato de la solicitud pasa al perfil --------------------------------------
create or replace function private.copy_request_gender_to_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.user_id is not null and new.gender is not null
     and (old.user_id is distinct from new.user_id or old.gender is distinct from new.gender) then
    update public.profiles
    set gender = new.gender
    where id = new.user_id and gender is null;
  end if;
  return new;
exception when others then
  -- El saludo nunca debe impedir que la persona active su cuenta.
  raise warning 'No se copió el sexo de la solicitud %: %', new.id, sqlerrm;
  return new;
end;
$function$;

drop trigger if exists invitation_requests_copy_gender on public.invitation_requests;
create trigger invitation_requests_copy_gender
  after update of user_id, gender on public.invitation_requests
  for each row execute function private.copy_request_gender_to_profile();

-- 3) Datos para el saludo ----------------------------------------------------------------------------
create or replace function public.get_my_welcome()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.profiles%rowtype;
  v_congregation text;
  v_first text;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  select * into v_profile from public.profiles where id = v_uid;
  if not found then
    return jsonb_build_object('needs_welcome', false);
  end if;

  select c.name into v_congregation
  from public.memberships m
  join public.congregations c on c.id = m.congregation_id
  where m.user_id = v_uid and m.member_status = 'active'
  order by c.name
  limit 1;

  v_first := split_part(regexp_replace(trim(coalesce(v_profile.full_name, '')), '\s+', ' ', 'g'), ' ', 1);

  return jsonb_build_object(
    'needs_welcome', v_profile.welcomed_at is null,
    'first_name', nullif(v_first, ''),
    'gender', v_profile.gender,
    'congregation', v_congregation
  );
end;
$function$;

-- 4) Marcar la bienvenida como vista (y guardar el sexo si aún no estaba) ------------------------------
create or replace function public.complete_my_welcome(p_gender text default null)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  v_current text;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  if p_gender is not null and p_gender not in ('male', 'female') then
    raise exception 'Elige Bienvenido o Bienvenida';
  end if;

  select gender into v_current from public.profiles where id = v_uid for update;
  if not found then
    raise exception 'Profile not found';
  end if;
  if v_current is null and p_gender is null then
    raise exception 'Elige Bienvenido o Bienvenida';
  end if;

  update public.profiles
  set gender = coalesce(p_gender, gender),
      welcomed_at = coalesce(welcomed_at, now()),
      updated_at = now()
  where id = v_uid;
  return true;
end;
$function$;

-- 5) Corregir el dato desde "Mi perfil" --------------------------------------------------------------
create or replace function public.set_my_gender(p_gender text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  if p_gender is null or p_gender not in ('male', 'female') then
    raise exception 'Elige Hombre o Mujer';
  end if;
  update public.profiles set gender = p_gender, updated_at = now() where id = v_uid;
  return found;
end;
$function$;

revoke all on function private.copy_request_gender_to_profile() from public, anon, authenticated;
revoke all on function public.get_my_welcome() from public, anon;
revoke all on function public.complete_my_welcome(text) from public, anon;
revoke all on function public.set_my_gender(text) from public, anon;
grant execute on function public.get_my_welcome() to authenticated;
grant execute on function public.complete_my_welcome(text) to authenticated;
grant execute on function public.set_my_gender(text) to authenticated;
