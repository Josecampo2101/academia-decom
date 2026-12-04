-- Rendimiento (continuación de la 18): private.can_view_academic_catalog evaluaba primero
-- can_manage_academic_catalog (otra función SECURITY DEFINER con varias consultas) para TODOS los usuarios.
-- Ahora se evalúa primero la rama barata de lectura ("publicado" y soy miembro activo del distrito o tengo un
-- rol de coordinación/tutoría) y después la de gestor. Es solo un reordenamiento del OR: devuelve exactamente
-- lo mismo que antes para cualquier usuario, distrito y estado. Misma firma, SECURITY DEFINER, search_path vacío.
create or replace function private.can_view_academic_catalog(p_district_id uuid, p_status text)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
  select p_district_id is not null
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid())
        and p.status = 'active'
    )
    and (
      (
        p_status = 'published'
        and (
          exists (
            select 1
            from public.memberships m
            join public.congregations c on c.id = m.congregation_id
            where m.user_id = (select auth.uid())
              and m.member_status = 'active'
              and c.district_id = p_district_id
              and c.status = 'active'
          )
          or exists (
            select 1
            from public.user_role_assignments ura
            join public.roles r on r.id = ura.role_id
            where ura.user_id = (select auth.uid())
              and ura.district_id = p_district_id
              and ura.congregation_id is null
              and r.role_key in ('district_coordinator', 'area_coordinator', 'tutor')
          )
        )
      )
      or private.can_manage_academic_catalog(p_district_id)
    );
$function$;
