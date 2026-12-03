-- T07: registro de acciones críticas (solo se agrega; nadie lo edita ni lo borra).
-- Eventos: asignar/quitar rol, traslado de membresía, aprobación/rechazo de solicitudes de ingreso.

create table if not exists public.critical_action_log (
  id uuid primary key default gen_random_uuid(),
  occurred_at timestamptz not null default now(),
  action text not null check (
    action in (
      'role_assigned',
      'role_removed',
      'membership_transferred',
      'invitation_request_approved',
      'invitation_request_rejected'
    )
  ),
  actor_user_id uuid,
  target_user_id uuid,
  district_id uuid,
  entity_table text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb
);

create index if not exists critical_action_log_district_time_idx
  on public.critical_action_log (district_id, occurred_at desc);
create index if not exists critical_action_log_target_idx
  on public.critical_action_log (target_user_id, occurred_at desc);

alter table public.critical_action_log enable row level security;

-- Lectura: administrador nacional, o quien gestiona el distrito del evento.
drop policy if exists critical_action_log_select_scope on public.critical_action_log;
create policy critical_action_log_select_scope
on public.critical_action_log for select to authenticated
using (
  has_role('national_admin')
  or (district_id is not null and can_manage_district(district_id))
);

revoke all on public.critical_action_log from anon, authenticated;
grant select on public.critical_action_log to authenticated;

-- Inmutable: ni siquiera el dueño de la tabla puede editar, borrar o vaciar.
create or replace function private.critical_action_log_immutable()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  raise exception 'El registro de acciones críticas no se puede modificar ni borrar';
end;
$function$;

drop trigger if exists critical_action_log_no_change on public.critical_action_log;
create trigger critical_action_log_no_change
before update or delete on public.critical_action_log
for each row execute function private.critical_action_log_immutable();

drop trigger if exists critical_action_log_no_truncate on public.critical_action_log;
create trigger critical_action_log_no_truncate
before truncate on public.critical_action_log
for each statement execute function private.critical_action_log_immutable();

-- Escritura: solo por estos disparadores (funciones internas).
create or replace function private.log_role_assignment_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if tg_op = 'INSERT' then
    insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
    values ('role_assigned', (select auth.uid()), new.user_id, new.district_id, 'user_role_assignments', new.id,
      jsonb_build_object('role_id', new.role_id, 'congregation_id', new.congregation_id, 'assigned_by', new.assigned_by));
    return new;
  end if;
  insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
  values ('role_removed', (select auth.uid()), old.user_id, old.district_id, 'user_role_assignments', old.id,
    jsonb_build_object('role_id', old.role_id, 'congregation_id', old.congregation_id));
  return old;
end;
$function$;

create or replace function private.log_membership_transfer()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid;
begin
  select m.user_id into v_user from public.memberships m where m.id = new.membership_id;
  insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
  values ('membership_transferred', coalesce(new.performed_by, (select auth.uid())), v_user, new.to_district_id,
    'membership_transfers', new.id,
    jsonb_build_object(
      'from_congregation_id', new.from_congregation_id,
      'to_congregation_id', new.to_congregation_id,
      'from_district_id', new.from_district_id,
      'to_district_id', new.to_district_id));
  return new;
end;
$function$;

create or replace function private.log_invitation_request_decision()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_district uuid;
begin
  if new.status is not distinct from old.status or new.status not in ('approved', 'rejected') then
    return new;
  end if;
  select i.district_id into v_district from public.invitations i where i.id = new.invitation_id;
  insert into public.critical_action_log(action, actor_user_id, target_user_id, district_id, entity_table, entity_id, details)
  values ('invitation_request_' || new.status, coalesce(new.reviewed_by, (select auth.uid())), new.user_id, v_district,
    'invitation_requests', new.id,
    jsonb_build_object('requested_role_id', new.requested_role_id, 'requested_congregation_id', new.requested_congregation_id));
  return new;
end;
$function$;

revoke all on function private.critical_action_log_immutable() from public, anon, authenticated;
revoke all on function private.log_role_assignment_change() from public, anon, authenticated;
revoke all on function private.log_membership_transfer() from public, anon, authenticated;
revoke all on function private.log_invitation_request_decision() from public, anon, authenticated;

drop trigger if exists user_role_assignments_critical_log on public.user_role_assignments;
create trigger user_role_assignments_critical_log
after insert or delete on public.user_role_assignments
for each row execute function private.log_role_assignment_change();

drop trigger if exists membership_transfers_critical_log on public.membership_transfers;
create trigger membership_transfers_critical_log
after insert on public.membership_transfers
for each row execute function private.log_membership_transfer();

drop trigger if exists invitation_requests_critical_log on public.invitation_requests;
create trigger invitation_requests_critical_log
after update of status on public.invitation_requests
for each row execute function private.log_invitation_request_decision();
