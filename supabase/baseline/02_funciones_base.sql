-- BASELINE (parte 2): funciones base de permisos y validación (public), extraídas de producción en solo lectura.
-- Nota: se normalizaron los saltos de línea (CRLF → LF); el comportamiento es idéntico.
-- Pendiente (parte 2b, cuando se pruebe el ingreso/traslados): accept_invitation, activate_approved_invitation,
-- claim_invitation_notifications, create_district, get_membership_transfer_area_reviews, get_membership_transfer_history,
-- resolve_membership_transfer_area_review, review_invitation_request, search_memberships_for_transfer,
-- submit_invitation_request, submit_invitation_request_v2, transfer_membership.

create or replace function public.set_updated_at()
 returns trigger
 language plpgsql
 set search_path to ''
as $function$
begin
  new.updated_at = now();
  return new;
end;
$function$;

create or replace function public.handle_new_auth_user()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), '')
  )
  on conflict (id) do nothing;

  return new;
end;
$function$;

create or replace function public.has_role(requested_role text, target_district uuid default null::uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        (SELECT auth.uid()) IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.profiles p
            WHERE p.id = (SELECT auth.uid())
              AND p.status = 'active'
        )
        AND EXISTS (
            SELECT 1
            FROM public.user_role_assignments ura
            JOIN public.roles r
                ON r.id = ura.role_id
            WHERE ura.user_id = (SELECT auth.uid())
              AND r.role_key = requested_role
              AND (
                  -- Administración nacional: alcance global.
                  (
                      r.role_key = 'national_admin'
                      AND ura.district_id IS NULL
                      AND ura.congregation_id IS NULL
                  )

                  OR

                  -- Coordinación distrital y comité distrital.
                  (
                      r.role_key IN (
                          'district_coordinator',
                          'area_coordinator'
                      )
                      AND target_district IS NOT NULL
                      AND ura.district_id = target_district
                      AND ura.congregation_id IS NULL
                  )

                  OR

                  -- Integrante: alcance congregacional.
                  (
                      r.role_key = 'member'
                      AND target_district IS NOT NULL
                      AND ura.district_id = target_district
                      AND ura.congregation_id IS NOT NULL
                      AND EXISTS (
                          SELECT 1
                          FROM public.memberships m
                          WHERE m.user_id = ura.user_id
                            AND m.congregation_id = ura.congregation_id
                            AND m.member_status = 'active'
                      )
                  )
              )
        );
$function$;

create or replace function public.is_district_coordinator(target_district uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select public.has_role('national_admin', target_district)
      or public.has_role('district_coordinator', target_district);
$function$;

create or replace function public.is_district_committee_member(p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_district_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.profiles p
            WHERE p.id = (SELECT auth.uid())
              AND p.status = 'active'
        )
        AND EXISTS (
            SELECT 1
            FROM public.user_role_assignments ura
            JOIN public.roles r
                ON r.id = ura.role_id
            WHERE ura.user_id = (SELECT auth.uid())
              AND r.role_key = 'area_coordinator'
              AND ura.district_id = p_district_id
              AND ura.congregation_id IS NULL
        );
$function$;

create or replace function public.is_congregation_coordinator(target_congregation uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
  select exists (
    select 1
    from public.congregations c
    where c.id = target_congregation
      and public.is_district_coordinator(c.district_id)
  );
$function$;

create or replace function public.is_area_coordinator(p_area_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_area_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.profiles p
            WHERE p.id = (SELECT auth.uid())
              AND p.status = 'active'
        )
        AND EXISTS (
            SELECT 1
            FROM public.area_memberships am
            JOIN public.memberships m
                ON m.id = am.membership_id
            JOIN public.user_role_assignments ura
                ON ura.user_id = m.user_id
            JOIN public.roles r
                ON r.id = ura.role_id
            WHERE am.area_id = p_area_id
              AND am.status = 'active'
              AND lower(trim(am.position)) = 'coordinator'
              AND am.district_id IS NOT NULL
              AND m.user_id = (SELECT auth.uid())
              AND m.member_status = 'active'
              AND r.role_key = 'area_coordinator'
              AND ura.district_id = am.district_id
              AND ura.congregation_id IS NULL
        );
$function$;

create or replace function public.can_view_district(p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_district_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.profiles p
            WHERE p.id = (SELECT auth.uid())
              AND p.status = 'active'
        )
        AND (
            public.has_role('national_admin')
            OR public.is_district_coordinator(p_district_id)
            OR public.is_district_committee_member(p_district_id)
        );
$function$;

create or replace function public.can_manage_district(p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_district_id IS NOT NULL
        AND (
            public.is_district_coordinator(p_district_id)
            OR public.is_district_committee_member(p_district_id)
        );
$function$;

create or replace function public.can_manage_congregation(p_congregation_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_congregation_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.congregations c
            WHERE c.id = p_congregation_id
              AND public.can_manage_district(c.district_id)
        );
$function$;

create or replace function public.can_manage_area(p_area_id uuid, p_district_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        p_area_id IS NOT NULL
        AND p_district_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.profiles p
            WHERE p.id = (SELECT auth.uid())
              AND p.status = 'active'
        )
        AND (
            -- Administrador nacional y coordinador distrital
            public.is_district_coordinator(p_district_id)

            OR

            -- Cualquier miembro activo del comité de ese distrito
            public.is_district_committee_member(p_district_id)
        );
$function$;

create or replace function public.can_manage_profile(target_user_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        target_user_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.memberships m
            JOIN public.congregations c
                ON c.id = m.congregation_id
            WHERE m.user_id = target_user_id
              AND m.member_status = 'active'
              AND public.can_manage_district(c.district_id)
        );
$function$;

create or replace function public.can_view_profile(target_user_id uuid)
 returns boolean
 language sql
 stable security definer
 set search_path to ''
as $function$
    SELECT
        target_user_id IS NOT NULL
        AND EXISTS (
            SELECT 1
            FROM public.memberships m
            JOIN public.congregations c
                ON c.id = m.congregation_id
            WHERE m.user_id = target_user_id
              AND public.can_view_district(c.district_id)
        );
$function$;

create or replace function public.validate_invitation_scope()
 returns trigger
 language plpgsql
 set search_path to ''
as $function$
DECLARE
    target_role text;
    congregation_district uuid;
    target_area uuid;
    base_member_role_id uuid;
    national_admin_role_id uuid;
BEGIN
    SELECT r.role_key
    INTO target_role
    FROM public.roles r
    WHERE r.id = NEW.role_id;

    IF target_role IS NULL THEN
        RAISE EXCEPTION 'El rol indicado no existe.';
    END IF;

    -- Obtener roles base.
    SELECT r.id
    INTO base_member_role_id
    FROM public.roles r
    WHERE r.role_key = 'member';

    SELECT r.id
    INTO national_admin_role_id
    FROM public.roles r
    WHERE r.role_key = 'national_admin';

    IF base_member_role_id IS NULL
       OR national_admin_role_id IS NULL THEN
        RAISE EXCEPTION
            'No se encontraron los roles base requeridos.';
    END IF;

    -- NUEVO MODELO: invitados y miembros de DECOM.
    IF NEW.invitation_type IN ('guest', 'decom_member') THEN

        IF NEW.district_id IS NULL
           OR NEW.congregation_id IS NOT NULL
           OR NEW.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'Las invitaciones generales requieren únicamente un distrito.';
        END IF;

        IF NEW.role_id IS DISTINCT FROM base_member_role_id THEN
            RAISE EXCEPTION
                'Las invitaciones generales deben utilizar el rol base member.';
        END IF;

        RETURN NEW;
    END IF;

    -- NUEVO MODELO: administración nacional.
    IF NEW.invitation_type = 'national_admin' THEN

        IF NEW.role_id IS DISTINCT FROM national_admin_role_id THEN
            RAISE EXCEPTION
                'La invitación nacional requiere el rol national_admin.';
        END IF;

        IF NEW.district_id IS NOT NULL
           OR NEW.congregation_id IS NOT NULL
           OR NEW.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'El administrador nacional no debe tener alcance territorial.';
        END IF;

        RETURN NEW;
    END IF;

    -- MODELO ANTERIOR: conservar compatibilidad.
    IF NEW.invitation_type = 'legacy' THEN

        IF target_role = 'national_admin' THEN
            IF NEW.district_id IS NOT NULL
               OR NEW.congregation_id IS NOT NULL
               OR NEW.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'El administrador nacional no debe tener distrito, congregación ni área.';
            END IF;

            RETURN NEW;
        END IF;

        IF target_role = 'district_coordinator' THEN
            IF NEW.district_id IS NULL
               OR NEW.congregation_id IS NOT NULL
               OR NEW.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'El coordinador distrital requiere únicamente un distrito.';
            END IF;
        END IF;

        IF target_role = 'area_coordinator' THEN
            IF NEW.district_id IS NULL
               OR NEW.congregation_id IS NULL
               OR NEW.area_id IS NULL THEN
                RAISE EXCEPTION
                    'El miembro del comité requiere distrito, congregación y área.';
            END IF;

            SELECT a.id
            INTO target_area
            FROM public.areas a
            WHERE a.id = NEW.area_id;

            IF target_area IS NULL THEN
                RAISE EXCEPTION 'El área indicada no existe.';
            END IF;
        END IF;

        IF target_role IN ('member', 'local_responsible') THEN
            IF NEW.district_id IS NULL
               OR NEW.congregation_id IS NULL
               OR NEW.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'Este rol requiere distrito y congregación, sin área.';
            END IF;
        END IF;

        IF target_role IN ('academic_editor', 'tutor')
           AND NEW.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'Este rol no admite asignación de área.';
        END IF;

        IF NEW.congregation_id IS NOT NULL THEN
            SELECT c.district_id
            INTO congregation_district
            FROM public.congregations c
            WHERE c.id = NEW.congregation_id;

            IF congregation_district IS NULL
               OR congregation_district IS DISTINCT FROM NEW.district_id THEN
                RAISE EXCEPTION
                    'La congregación no pertenece al distrito indicado.';
            END IF;
        END IF;

        RETURN NEW;
    END IF;

    RAISE EXCEPTION
        'El tipo de invitación indicado no es válido: %',
        NEW.invitation_type;
END;
$function$;

create or replace function public.validate_user_role_assignment_scope()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_role_key text;
    v_congregation_district uuid;
BEGIN
    -- Obtener el tipo de rol
    SELECT r.role_key
    INTO v_role_key
    FROM public.roles r
    WHERE r.id = NEW.role_id;

    IF v_role_key IS NULL THEN
        RAISE EXCEPTION 'El rol indicado no existe.';
    END IF;

    -- Administración nacional: ámbito global
    IF v_role_key = 'national_admin' THEN

        IF NEW.district_id IS NOT NULL
           OR NEW.congregation_id IS NOT NULL THEN
            RAISE EXCEPTION
                'national_admin debe tener ámbito global.';
        END IF;

    -- Roles de ámbito distrital
    ELSIF v_role_key IN (
        'district_coordinator',
        'area_coordinator'
    ) THEN

        IF NEW.district_id IS NULL
           OR NEW.congregation_id IS NOT NULL THEN
            RAISE EXCEPTION
                'El rol % requiere ámbito distrital.',
                v_role_key;
        END IF;

    -- Roles de ámbito congregacional
    ELSIF v_role_key IN (
        'member',
        'local_responsible'
    ) THEN

        IF NEW.district_id IS NULL
           OR NEW.congregation_id IS NULL THEN
            RAISE EXCEPTION
                'El rol % requiere ámbito congregacional.',
                v_role_key;
        END IF;

        -- Verificar que la congregación pertenezca al distrito
        SELECT c.district_id
        INTO v_congregation_district
        FROM public.congregations c
        WHERE c.id = NEW.congregation_id;

        IF v_congregation_district IS NULL
           OR v_congregation_district <> NEW.district_id THEN
            RAISE EXCEPTION
                'La congregación no pertenece al distrito indicado.';
        END IF;

    -- Roles pendientes de definición
    ELSIF v_role_key IN (
        'academic_editor',
        'tutor'
    ) THEN

        NULL;

    ELSE
        RAISE EXCEPTION
            'No existe una definición de ámbito para el rol %.',
            v_role_key;
    END IF;

    RETURN NEW;
END;
$function$;

-- Disparadores de las tablas base
create trigger congregations_set_updated_at before update on public.congregations for each row execute function public.set_updated_at();
create trigger districts_set_updated_at before update on public.districts for each row execute function public.set_updated_at();
create trigger profiles_set_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger invitations_validate_scope before insert or update on public.invitations for each row execute function public.validate_invitation_scope();
create trigger validate_user_role_assignment_scope before insert or update of role_id, district_id, congregation_id on public.user_role_assignments for each row execute function public.validate_user_role_assignment_scope();

-- Crea el perfil al registrarse un usuario en Supabase Auth (Staging: se crea en el esquema auth)
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_auth_user();
