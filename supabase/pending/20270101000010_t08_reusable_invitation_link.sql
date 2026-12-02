-- T08: enlace de solicitud de ingreso REUTILIZABLE (varias personas con el mismo enlace).
-- Solo para invitaciones de tipo 'guest' (rol Integrante). Los enlaces de coordinadores (decom_member),
-- administrador nacional y los antiguos siguen siendo de un solo uso. El captcha y la aprobación manual
-- de cada solicitud no cambian: el enlace solo permite PEDIR ingreso, nadie entra sin aprobación.

alter table public.invitations add column if not exists reusable boolean not null default false;

alter table public.invitations drop constraint if exists invitations_reusable_only_guest;
alter table public.invitations add constraint invitations_reusable_only_guest
  check (not reusable or invitation_type = 'guest');

create or replace function public.activate_approved_invitation(p_request_id uuid)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    current_user_id uuid;
    current_email text;
    profile_status text;

    request_record public.invitation_requests%ROWTYPE;
    invitation_record public.invitations%ROWTYPE;

    target_role text;
    target_role_id uuid;
    target_district uuid;
    target_congregation uuid;
    membership_congregation uuid;

    membership_record_id uuid;
BEGIN
    -- 1. Identificar al usuario autenticado.
    current_user_id := (SELECT auth.uid());

    IF current_user_id IS NULL THEN
        RAISE EXCEPTION
            'Debes iniciar sesión para activar tu cuenta.';
    END IF;

    -- Evitar activaciones simultáneas del mismo usuario.
    PERFORM pg_catalog.pg_advisory_xact_lock(
        pg_catalog.hashtext(current_user_id::text)
    );

    -- 2. Obtener el correo verificado.
    SELECT lower(trim(u.email))
    INTO current_email
    FROM auth.users u
    WHERE u.id = current_user_id
      AND u.email_confirmed_at IS NOT NULL;

    IF current_email IS NULL THEN
        RAISE EXCEPTION
            'Debes confirmar tu correo electrónico antes de activar tu cuenta.';
    END IF;

    -- 3. Buscar y bloquear la solicitud.
    SELECT *
    INTO request_record
    FROM public.invitation_requests
    WHERE id = p_request_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'La solicitud no existe.';
    END IF;

    IF request_record.status <> 'approved' THEN
        RAISE EXCEPTION
            'La solicitud todavía no ha sido aprobada.';
    END IF;

    IF lower(trim(request_record.email)) <> current_email THEN
        RAISE EXCEPTION
            'El correo de tu cuenta no coincide con el de la solicitud.';
    END IF;

    IF request_record.user_id IS NOT NULL
       AND request_record.user_id <> current_user_id THEN
        RAISE EXCEPTION
            'Esta solicitud ya está vinculada a otra cuenta.';
    END IF;

    -- 4. Obtener y bloquear la invitación.
    SELECT *
    INTO invitation_record
    FROM public.invitations
    WHERE id = request_record.invitation_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'La invitación relacionada no existe.';
    END IF;

    -- 5. Determinar el rol según el tipo de invitación.
    target_district := invitation_record.district_id;
    target_congregation := invitation_record.congregation_id;
    membership_congregation := invitation_record.congregation_id;

    IF invitation_record.invitation_type IN ('guest', 'decom_member') THEN

        -- Las invitaciones nuevas no deben tener congregación ni área
        -- preasignadas. La congregación la selecciona el solicitante.
        IF invitation_record.district_id IS NULL
           OR invitation_record.congregation_id IS NOT NULL
           OR invitation_record.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'La configuración de la invitación nueva tiene un alcance incorrecto.';
        END IF;

        -- El rol base de estas invitaciones debe ser member.
        IF NOT EXISTS (
            SELECT 1
            FROM public.roles r
            WHERE r.id = invitation_record.role_id
              AND r.role_key = 'member'
        ) THEN
            RAISE EXCEPTION
                'La invitación no tiene configurado el rol base Integrante.';
        END IF;

        -- La congregación procede de la solicitud.
        membership_congregation :=
            request_record.requested_congregation_id;

        IF membership_congregation IS NULL THEN
            RAISE EXCEPTION
                'La solicitud no tiene una congregación seleccionada.';
        END IF;

        -- El rol definitivo procede del rol solicitado y aprobado.
        SELECT r.id, r.role_key
        INTO target_role_id, target_role
        FROM public.roles r
        WHERE r.id = request_record.requested_role_id;

        IF target_role IS NULL THEN
            RAISE EXCEPTION
                'No se encontró el rol solicitado.';
        END IF;

        IF invitation_record.invitation_type = 'guest' THEN

            IF target_role <> 'member' THEN
                RAISE EXCEPTION
                    'La invitación de invitado únicamente permite el rol Integrante.';
            END IF;

            -- Integrante: alcance de distrito y congregación.
            target_congregation := membership_congregation;

        ELSIF invitation_record.invitation_type = 'decom_member' THEN

            IF target_role NOT IN (
                'district_coordinator',
                'area_coordinator'
            ) THEN
                RAISE EXCEPTION
                    'El rol solicitado no está permitido para miembros de DECOM.';
            END IF;

            -- Coordinadores: alcance distrital, sin congregación.
            target_congregation := NULL;

        END IF;

    ELSIF invitation_record.invitation_type = 'national_admin' THEN

        -- El administrador nacional debe proceder de una invitación especial.
        SELECT r.id, r.role_key
        INTO target_role_id, target_role
        FROM public.roles r
        WHERE r.id = invitation_record.role_id;

        IF target_role <> 'national_admin'
           OR invitation_record.district_id IS NOT NULL
           OR invitation_record.congregation_id IS NOT NULL
           OR invitation_record.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'La invitación de administrador nacional tiene un alcance incorrecto.';
        END IF;

        target_district := NULL;
        target_congregation := NULL;
        membership_congregation := NULL;

    ELSIF invitation_record.invitation_type = 'legacy' THEN

        -- Compatibilidad con invitaciones del sistema anterior.
        SELECT r.id, r.role_key
        INTO target_role_id, target_role
        FROM public.roles r
        WHERE r.id = invitation_record.role_id;

        IF target_role IS NULL THEN
            RAISE EXCEPTION
                'El rol de la invitación no existe.';
        END IF;

        IF target_role NOT IN (
            'national_admin',
            'district_coordinator',
            'area_coordinator',
            'academic_editor',
            'member',
            'local_responsible',
            'tutor'
        ) THEN
            RAISE EXCEPTION
                'Este rol no puede activarse mediante invitación.';
        END IF;

        IF target_role = 'national_admin' THEN

            IF target_district IS NOT NULL
               OR target_congregation IS NOT NULL
               OR invitation_record.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'La invitación nacional no debe tener distrito, congregación ni área.';
            END IF;

            target_district := NULL;
            target_congregation := NULL;
            membership_congregation := NULL;

        ELSIF target_role = 'district_coordinator' THEN

            IF target_district IS NULL
               OR target_congregation IS NOT NULL
               OR invitation_record.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'La invitación del coordinador distrital tiene un alcance incorrecto.';
            END IF;

            target_congregation := NULL;
            membership_congregation := NULL;

        ELSIF target_role = 'area_coordinator' THEN

            IF target_district IS NULL
               OR target_congregation IS NULL
               OR invitation_record.area_id IS NULL THEN
                RAISE EXCEPTION
                    'La invitación del coordinador de área tiene un alcance incorrecto.';
            END IF;

            -- Se conserva el comportamiento anterior para invitaciones legacy.
            target_congregation := NULL;

        ELSIF target_role IN ('member', 'local_responsible') THEN

            IF target_district IS NULL
               OR target_congregation IS NULL
               OR invitation_record.area_id IS NOT NULL THEN
                RAISE EXCEPTION
                    'La invitación requiere distrito y congregación, sin área.';
            END IF;

        END IF;

        IF target_role IN ('academic_editor', 'tutor')
           AND invitation_record.area_id IS NOT NULL THEN
            RAISE EXCEPTION
                'Esta invitación no puede tener un área asignada.';
        END IF;

    ELSE
        RAISE EXCEPTION
            'El tipo de invitación no está permitido para activar cuentas.';
    END IF;

    -- 6a. Enlace reutilizable (T08): nunca se marca como utilizado; un reintento de la misma persona es idempotente.
    IF invitation_record.reusable AND request_record.user_id = current_user_id THEN
        RETURN jsonb_build_object(
            'success', true,
            'idempotent', true,
            'user_id', current_user_id,
            'role', target_role,
            'district_id', target_district,
            'congregation_id', membership_congregation,
            'area_id', NULL,
            'message',
                'Tu cuenta ya había sido activada correctamente.'
        );
    END IF;

    -- 6. Gestionar reintentos de una activación completada.
    IF invitation_record.accepted_at IS NOT NULL THEN

        IF request_record.user_id = current_user_id THEN
            RETURN jsonb_build_object(
                'success', true,
                'idempotent', true,
                'user_id', current_user_id,
                'role', target_role,
                'district_id', target_district,
                'congregation_id', membership_congregation,
                'area_id',
                    CASE
                        WHEN invitation_record.invitation_type = 'legacy'
                        THEN invitation_record.area_id
                        ELSE NULL
                    END,
                'message',
                    'Tu cuenta ya había sido activada correctamente.'
            );
        END IF;

        RAISE EXCEPTION
            'Esta invitación ya fue utilizada.';
    END IF;

    -- 7. Comprobar vigencia y revocación.
    IF invitation_record.revoked_at IS NOT NULL THEN
        RAISE EXCEPTION
            'Esta invitación fue revocada.';
    END IF;

    IF invitation_record.expires_at <= pg_catalog.now() THEN
        RAISE EXCEPTION
            'Esta invitación ha vencido.';
    END IF;

    -- 8. Verificar perfil activo.
    SELECT p.status
    INTO profile_status
    FROM public.profiles p
    WHERE p.id = current_user_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'No se encontró el perfil de usuario.';
    END IF;

    IF profile_status <> 'active' THEN
        RAISE EXCEPTION
            'Tu perfil no está activo. Contacta al administrador.';
    END IF;

    -- 9. Verificar distrito activo.
    IF target_district IS NOT NULL
       AND NOT EXISTS (
           SELECT 1
           FROM public.districts d
           WHERE d.id = target_district
             AND d.status = 'active'
       ) THEN
        RAISE EXCEPTION
            'El distrito de la invitación no está activo.';
    END IF;

    -- 10. Verificar congregación de membresía.
    IF membership_congregation IS NOT NULL
       AND NOT EXISTS (
           SELECT 1
           FROM public.congregations c
           WHERE c.id = membership_congregation
             AND c.district_id = target_district
             AND c.status = 'active'
       ) THEN
        RAISE EXCEPTION
            'La congregación no está activa o no pertenece al distrito indicado.';
    END IF;

    -- 11. Verificar área únicamente para invitaciones legacy.
    IF invitation_record.invitation_type = 'legacy'
       AND invitation_record.area_id IS NOT NULL
       AND NOT EXISTS (
           SELECT 1
           FROM public.areas a
           WHERE a.id = invitation_record.area_id
             AND a.status = 'active'
       ) THEN
        RAISE EXCEPTION
            'El área asignada a la invitación no está activa.';
    END IF;

    -- 12. Actualizar datos básicos del perfil.
    UPDATE public.profiles
    SET
        full_name = trim(request_record.full_name),
        phone = request_record.phone,
        updated_at = pg_catalog.now()
    WHERE id = current_user_id;

    -- 13. Crear asignación del rol.
    INSERT INTO public.user_role_assignments (
        user_id,
        role_id,
        district_id,
        congregation_id,
        assigned_by
    )
    VALUES (
        current_user_id,
        target_role_id,
        target_district,
        target_congregation,
        request_record.reviewed_by
    )
    ON CONFLICT DO NOTHING;

    -- 14. Crear o reactivar membresía congregacional.
    IF membership_congregation IS NOT NULL THEN

        INSERT INTO public.memberships (
            user_id,
            congregation_id,
            member_status
        )
        VALUES (
            current_user_id,
            membership_congregation,
            'active'
        )
        ON CONFLICT (user_id, congregation_id)
        DO UPDATE SET
            member_status = 'active'
        RETURNING id INTO membership_record_id;

    END IF;

    -- 15. Pertenencia a área solamente para invitaciones legacy.
    IF invitation_record.invitation_type = 'legacy'
       AND target_role = 'area_coordinator' THEN

        IF membership_record_id IS NULL THEN
            RAISE EXCEPTION
                'No se pudo obtener la membresía congregacional.';
        END IF;

        INSERT INTO public.area_memberships (
            membership_id,
            area_id,
            position,
            status,
            district_id
        )
        VALUES (
            membership_record_id,
            invitation_record.area_id,
            'coordinator',
            'active',
            invitation_record.district_id
        )
        ON CONFLICT (
            membership_id,
            area_id,
            district_id
        )
        DO UPDATE SET
            position = 'coordinator',
            status = 'active';

    END IF;

    -- 16. Vincular solicitud con el usuario.
    UPDATE public.invitation_requests
    SET user_id = current_user_id
    WHERE id = p_request_id;

    -- 17. Marcar invitación como utilizada (los enlaces reutilizables siguen abiertos para más personas).
    IF NOT invitation_record.reusable THEN
        UPDATE public.invitations
        SET accepted_at = pg_catalog.now()
        WHERE id = invitation_record.id
          AND accepted_at IS NULL;

        IF NOT FOUND THEN
            RAISE EXCEPTION
                'No se pudo registrar la utilización de la invitación.';
        END IF;
    END IF;

    -- 18. Respuesta.
    RETURN jsonb_build_object(
        'success', true,
        'idempotent', false,
        'user_id', current_user_id,
        'role', target_role,
        'district_id', target_district,
        'congregation_id', membership_congregation,
        'area_id',
            CASE
                WHEN invitation_record.invitation_type = 'legacy'
                THEN invitation_record.area_id
                ELSE NULL
            END,
        'message',
            'Tu cuenta ha sido activada correctamente.'
    );

END;
$function$;
