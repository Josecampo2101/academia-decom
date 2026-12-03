-- BASELINE (parte 4): permisos de tabla y políticas de seguridad por filas (RLS) de las tablas base.
-- Extraído de producción (solo lectura). Las políticas congregations_insert_admin_scope y
-- congregations_select_scope ya las crean las migraciones, por eso no se repiten aquí.
-- Nota: roles queda legible/modificable por anon a nivel de tabla igual que producción (hallazgo T46);
-- la tabla roles solo tiene política de lectura, así que las escrituras las frena RLS.

-- Permisos de tabla (igual a producción)
revoke all on public.districts, public.areas, public.congregations, public.profiles, public.roles,
  public.memberships, public.area_memberships, public.user_role_assignments, public.invitations,
  public.invitation_requests, public.invitation_notifications, public.membership_transfers,
  public.membership_transfer_area_reviews from anon, authenticated;

grant select on public.area_memberships to authenticated;
grant select on public.areas to authenticated;
grant select, insert, update, delete on public.congregations to authenticated;
grant select on public.districts to authenticated;
grant select on public.invitation_requests to authenticated;
grant select, insert, update on public.invitations to authenticated;
grant select, update, delete on public.memberships to authenticated;
grant select on public.profiles to authenticated;
grant update (avatar_path, full_name, phone, updated_at) on public.profiles to authenticated;
grant all on public.roles to anon, authenticated;
grant select on public.user_role_assignments to authenticated;

-- area_memberships
create policy area_memberships_delete_admin_scope on public.area_memberships for delete to authenticated
using (can_manage_area(area_id, district_id));
create policy area_memberships_insert_admin_scope on public.area_memberships for insert to authenticated
with check (can_manage_area(area_id, district_id));
create policy area_memberships_select_own_or_scope on public.area_memberships for select to authenticated
using ((exists (select 1 from memberships m where ((m.id = area_memberships.membership_id) and (m.user_id = (select auth.uid() as uid))))) or can_view_district(district_id));
create policy area_memberships_update_admin_scope on public.area_memberships for update to authenticated
using (can_manage_area(area_id, district_id)) with check (can_manage_area(area_id, district_id));

-- areas
create policy areas_delete_national_admin on public.areas for delete to authenticated
using (has_role('national_admin'::text));
create policy areas_insert_national_admin on public.areas for insert to authenticated
with check (has_role('national_admin'::text));
create policy areas_select_authenticated on public.areas for select to authenticated
using (true);
create policy areas_update_national_admin on public.areas for update to authenticated
using (has_role('national_admin'::text)) with check (has_role('national_admin'::text));

-- congregations
create policy congregations_delete_admin_scope on public.congregations for delete to authenticated
using (can_manage_district(district_id));
create policy congregations_update_admin_scope on public.congregations for update to authenticated
using (can_manage_district(district_id)) with check (can_manage_district(district_id));

-- districts
create policy districts_delete_national_admin on public.districts for delete to authenticated
using (has_role('national_admin'::text));
create policy districts_insert_national_admin on public.districts for insert to authenticated
with check (has_role('national_admin'::text));
create policy districts_select_authenticated on public.districts for select to authenticated
using (((status = 'active'::text) or has_role('national_admin'::text) or is_district_coordinator(id)));
create policy districts_update_national_admin on public.districts for update to authenticated
using (has_role('national_admin'::text)) with check (has_role('national_admin'::text));

-- invitations
create policy invitations_delete_admin_scope on public.invitations for delete to authenticated
using (((has_role('national_admin'::text) or can_manage_district(district_id)) and (exists (select 1 from roles r where ((r.id = invitations.role_id) and (r.role_key = any (array['district_coordinator'::text, 'area_coordinator'::text, 'academic_editor'::text, 'member'::text, 'local_responsible'::text, 'tutor'::text])))))));
create policy invitations_insert_admin_scope on public.invitations for insert to authenticated
with check (((has_role('national_admin'::text) or can_manage_district(district_id)) and (exists (select 1 from roles r where ((r.id = invitations.role_id) and (r.role_key = any (array['district_coordinator'::text, 'area_coordinator'::text, 'academic_editor'::text, 'member'::text, 'local_responsible'::text, 'tutor'::text])))))));
create policy invitations_select_admin_scope on public.invitations for select to authenticated
using ((has_role('national_admin'::text) or can_manage_district(district_id)));
create policy invitations_update_admin_scope on public.invitations for update to authenticated
using ((has_role('national_admin'::text) or can_manage_district(district_id)))
with check (((has_role('national_admin'::text) or can_manage_district(district_id)) and (exists (select 1 from roles r where ((r.id = invitations.role_id) and (r.role_key = any (array['district_coordinator'::text, 'area_coordinator'::text, 'academic_editor'::text, 'member'::text, 'local_responsible'::text, 'tutor'::text])))))));

-- memberships
create policy memberships_delete_admin_scope on public.memberships for delete to authenticated
using ((has_role('national_admin'::text) or can_manage_congregation(congregation_id) or is_congregation_coordinator(congregation_id)));
create policy memberships_insert_admin_scope on public.memberships for insert to authenticated
with check ((has_role('national_admin'::text) or can_manage_congregation(congregation_id)));
create policy memberships_select_own_or_scope on public.memberships for select to authenticated
using (((user_id = (select auth.uid() as uid)) or (exists (select 1 from congregations c where ((c.id = memberships.congregation_id) and can_view_district(c.district_id))))));
create policy memberships_update_admin_scope on public.memberships for update to authenticated
using ((has_role('national_admin'::text) or can_manage_congregation(congregation_id) or is_congregation_coordinator(congregation_id)))
with check ((has_role('national_admin'::text) or can_manage_congregation(congregation_id) or is_congregation_coordinator(congregation_id)));

-- profiles
create policy profiles_select_own_or_district_scope on public.profiles for select to authenticated
using (((id = (select auth.uid() as uid)) or can_view_profile(id)));
create policy profiles_update_own_or_district_scope on public.profiles for update to authenticated
using (((id = (select auth.uid() as uid)) or can_manage_profile(id)))
with check (((id = (select auth.uid() as uid)) or can_manage_profile(id)));

-- roles
create policy roles_select_public on public.roles for select to anon, authenticated
using (true);

-- user_role_assignments
create policy role_assignments_delete_national on public.user_role_assignments for delete to authenticated
using (has_role('national_admin'::text));
create policy role_assignments_insert_national on public.user_role_assignments for insert to authenticated
with check (has_role('national_admin'::text));
create policy role_assignments_select_own_or_national on public.user_role_assignments for select to authenticated
using (((user_id = (select auth.uid() as uid)) or has_role('national_admin'::text)));
create policy role_assignments_update_national on public.user_role_assignments for update to authenticated
using (has_role('national_admin'::text)) with check (has_role('national_admin'::text));
