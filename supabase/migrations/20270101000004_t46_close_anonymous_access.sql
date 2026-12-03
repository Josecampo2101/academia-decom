-- T46: los visitantes sin sesión (anon) pierden permisos de tabla en roles y
-- academic_course_tutor_assignments, y el catálogo de roles deja de ser público.
-- La invitación pública sigue funcionando: su API lee roles con la llave de servicio.
-- SOLO STAGING hasta orden expresa de aplicarlo en producción.

revoke all on public.roles from anon;
revoke all on public.academic_course_tutor_assignments from anon;

drop policy if exists roles_select_public on public.roles;
drop policy if exists roles_select_authenticated on public.roles;
create policy roles_select_authenticated on public.roles
  for select to authenticated
  using (true);
