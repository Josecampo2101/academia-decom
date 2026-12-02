-- T31 (PROVISIONAL hasta que se decida T30): emisión de certificados con código único y revocación.
-- Quién autoriza: quien gestiona el distrito del curso (can_manage_district) o el administrador nacional.
-- Solo se puede certificar una inscripción en estado 'completed'. Nadie escribe directo: solo por funciones.

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16)),
  enrollment_id uuid not null unique references public.course_enrollments(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete restrict,
  course_id uuid not null references public.courses(id) on delete restrict,
  district_id uuid not null references public.districts(id) on delete restrict,
  holder_name text not null,   -- copia del nombre al emitir: el documento no cambia si luego editan el perfil
  course_title text not null,  -- copia del título al emitir
  issued_at timestamptz not null default now(),
  issued_by uuid not null,
  status text not null default 'issued' check (status in ('issued', 'revoked')),
  revoked_at timestamptz,
  revoked_by uuid,
  revoke_reason text,
  constraint certificates_revoked_complete check (
    (status = 'issued' and revoked_at is null and revoked_by is null and revoke_reason is null)
    or (status = 'revoked' and revoked_at is not null and revoked_by is not null and length(trim(revoke_reason)) >= 5)
  )
);

create index if not exists certificates_user_idx on public.certificates (user_id);
create index if not exists certificates_district_idx on public.certificates (district_id, issued_at desc);

alter table public.certificates enable row level security;

drop policy if exists certificates_select_scope on public.certificates;
create policy certificates_select_scope
on public.certificates for select to authenticated
using (
  user_id = (select auth.uid())
  or has_role('national_admin')
  or can_manage_district(district_id)
);

revoke all on public.certificates from anon, authenticated;
grant select on public.certificates to authenticated;

-- Solo cambia de 'issued' a 'revoked'; el resto de datos queda congelado y no se borra.
create or replace function private.certificates_guard()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if tg_op = 'DELETE' then
    raise exception 'Los certificados no se borran; se revocan';
  end if;
  if old.status = 'revoked' then
    raise exception 'Un certificado revocado no se puede modificar';
  end if;
  if new.id is distinct from old.id or new.code is distinct from old.code
     or new.enrollment_id is distinct from old.enrollment_id or new.user_id is distinct from old.user_id
     or new.course_id is distinct from old.course_id or new.district_id is distinct from old.district_id
     or new.holder_name is distinct from old.holder_name or new.course_title is distinct from old.course_title
     or new.issued_at is distinct from old.issued_at or new.issued_by is distinct from old.issued_by then
    raise exception 'Los datos de un certificado emitido no se pueden modificar';
  end if;
  return new;
end;
$function$;

drop trigger if exists certificates_no_change on public.certificates;
create trigger certificates_no_change
before update or delete on public.certificates
for each row execute function private.certificates_guard();

-- El registro de acciones críticas (T07) también cubre certificados.
alter table public.critical_action_log drop constraint if exists critical_action_log_action_check;
alter table public.critical_action_log add constraint critical_action_log_action_check check (
  action in (
    'role_assigned', 'role_removed', 'membership_transferred',
    'invitation_request_approved', 'invitation_request_rejected',
    'certificate_issued', 'certificate_revoked'
  )
);

create or replace function public.issue_certificate(p_enrollment_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  e record;
  v_name text;
  v_title text;
  v_id uuid;
begin
  if v_uid is null then raise exception 'Inicia sesión para emitir certificados'; end if;
  select * into e from public.course_enrollments where id = p_enrollment_id;
  if not found then raise exception 'Inscripción no encontrada'; end if;
  if not (public.has_role('national_admin') or public.can_manage_district(e.district_id)) then
    raise exception 'No tienes permiso para emitir certificados en este distrito';
  end if;
  if e.status <> 'completed' then raise exception 'Solo se certifica un curso completado'; end if;
  select coalesce(nullif(trim(full_name), ''), 'Sin nombre') into v_name from public.profiles where id = e.user_id;
  select title into v_title from public.courses where id = e.course_id;
  insert into public.certificates(enrollment_id, user_id, course_id, district_id, holder_name, course_title, issued_by)
  values (e.id, e.user_id, e.course_id, e.district_id, coalesce(v_name, 'Sin nombre'), v_title, v_uid)
  returning id into v_id;
  insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
  values ('certificate_issued', v_uid, e.user_id, e.district_id, 'certificates', v_id, jsonb_build_object('course_id', e.course_id));
  return v_id;
exception when unique_violation then
  raise exception 'Esta inscripción ya tiene un certificado';
end;
$function$;

create or replace function public.revoke_certificate(p_certificate_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := (select auth.uid());
  c record;
begin
  if v_uid is null then raise exception 'Inicia sesión para revocar certificados'; end if;
  select * into c from public.certificates where id = p_certificate_id;
  if not found then raise exception 'Certificado no encontrado'; end if;
  if not (public.has_role('national_admin') or public.can_manage_district(c.district_id)) then
    raise exception 'No tienes permiso para revocar certificados en este distrito';
  end if;
  if c.status = 'revoked' then raise exception 'El certificado ya está revocado'; end if;
  if length(trim(coalesce(p_reason, ''))) < 5 then raise exception 'Indica el motivo de la revocación'; end if;
  update public.certificates
    set status = 'revoked', revoked_at = now(), revoked_by = v_uid, revoke_reason = trim(p_reason)
    where id = p_certificate_id;
  insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
  values ('certificate_revoked', v_uid, c.user_id, c.district_id, 'certificates', c.id, jsonb_build_object('reason', trim(p_reason)));
end;
$function$;

revoke all on function public.issue_certificate(uuid) from public, anon;
revoke all on function public.revoke_certificate(uuid, text) from public, anon;
grant execute on function public.issue_certificate(uuid) to authenticated;
grant execute on function public.revoke_certificate(uuid, text) to authenticated;
