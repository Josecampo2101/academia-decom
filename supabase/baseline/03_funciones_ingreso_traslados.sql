-- BASELINE (parte 3): funciones de ingreso, notificaciones, distritos y traslados (extraídas de producción, solo lectura).
-- Saltos de línea normalizados (CRLF → LF); comportamiento idéntico.

create or replace function public.accept_invitation(p_token_hash text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_user_id uuid;
    v_email text;
    v_invitation public.invitations%ROWTYPE;
    v_role_key text;
    v_membership_id uuid;
    v_assignment_congregation uuid;
BEGIN
    -- 1. Identificar al usuario autenticado.
    v_user_id := (SELECT auth.uid());

    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión para aceptar una invitación.';
    END IF;

    IF p_token_hash IS NULL OR btrim(p_token_hash) = '' THEN
        RAISE EXCEPTION 'El token de invitación no es válido.';
    END IF;

    -- 2. Obtener el correo real de la cuenta autenticada.
    SELECT lower(btrim(u.email))
    INTO v_email
    FROM auth.users u
    WHERE u.id = v_user_id;

    IF v_email IS NULL THEN
        RAISE EXCEPTION 'No se pudo verificar el correo de tu cuenta.';
    END IF;

    -- 3. Buscar y bloquear la invitación.
    SELECT i.*
    INTO v_invitation
    FROM public.invitations i
    WHERE i.token_hash = p_token_hash
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'La invitación no existe o el enlace no es válido.';
    END IF;

    -- 4. Impedir que las invitaciones nuevas eviten la aprobación.
    IF v_invitation.invitation_type IS DISTINCT FROM 'legacy' THEN
        RAISE EXCEPTION
            'Esta invitación requiere una solicitud y aprobación administrativa.';
    END IF;

    -- 5. Verificar correo.
    IF lower(btrim(v_invitation.email)) IS DISTINCT FROM v_email THEN
        RAISE EXCEPTION
            'El correo de tu cuenta no coincide con el de la invitación.';
    END IF;

    -- 6. Verificar estado.
    IF v_invitation.accepted_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación ya fue aceptada.';
    END IF;

    IF v_invitation.revoked_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación fue revocada.';
    END IF;

    IF v_invitation.expires_at <= now() THEN
        RAISE EXCEPTION 'Esta invitación ha vencido.';
    END IF;

    -- 7. Obtener y validar el rol.
    SELECT r.role_key
    INTO v_role_key
    FROM public.roles r
    WHERE r.id = v_invitation.role_id;

    IF v_role_key IS NULL OR v_role_key = 'national_admin' THEN
        RAISE EXCEPTION 'El rol de la invitación no está permitido.';
    END IF;

    -- 8. Determinar el ámbito de la asignación administrativa.
    IF v_role_key IN (
        'district_coordinator',
        'area_coordinator'
    ) THEN
        v_assignment_congregation := NULL;
    ELSE
        v_assignment_congregation := v_invitation.congregation_id;
    END IF;

    -- 9. Crear o recuperar membresía congregacional.
    IF v_invitation.congregation_id IS NOT NULL THEN

        INSERT INTO public.memberships (
            user_id,
            congregation_id,
            member_status
        )
        VALUES (
            v_user_id,
            v_invitation.congregation_id,
            'active'
        )
        ON CONFLICT (user_id, congregation_id)
        DO UPDATE SET member_status = 'active'
        RETURNING id INTO v_membership_id;

    END IF;

    -- 10. Evitar asignaciones de rol duplicadas.
    PERFORM pg_catalog.pg_advisory_xact_lock(
        pg_catalog.hashtextextended(
            v_user_id::text || ':' ||
            v_invitation.role_id::text || ':' ||
            COALESCE(v_invitation.district_id::text, '') || ':' ||
            COALESCE(v_assignment_congregation::text, ''),
            0
        )
    );

    IF NOT EXISTS (
        SELECT 1
        FROM public.user_role_assignments ura
        WHERE ura.user_id = v_user_id
          AND ura.role_id = v_invitation.role_id
          AND ura.district_id IS NOT DISTINCT FROM v_invitation.district_id
          AND ura.congregation_id IS NOT DISTINCT FROM v_assignment_congregation
    ) THEN

        INSERT INTO public.user_role_assignments (
            user_id,
            role_id,
            district_id,
            congregation_id,
            assigned_by
        )
        VALUES (
            v_user_id,
            v_invitation.role_id,
            v_invitation.district_id,
            v_assignment_congregation,
            v_invitation.invited_by
        );

    END IF;

    -- 11. Crear o recuperar asignación territorial histórica.
    IF v_role_key = 'area_coordinator' THEN

        IF v_membership_id IS NULL THEN
            RAISE EXCEPTION
                'No se pudo establecer la membresía congregacional del coordinador.';
        END IF;

        INSERT INTO public.area_memberships (
            membership_id,
            area_id,
            district_id,
            position,
            status
        )
        VALUES (
            v_membership_id,
            v_invitation.area_id,
            v_invitation.district_id,
            'coordinator',
            'active'
        )
        ON CONFLICT (membership_id, area_id, district_id)
        DO UPDATE SET
            position = 'coordinator',
            status = 'active';

    END IF;

    -- 12. Marcar la invitación como aceptada.
    UPDATE public.invitations
    SET accepted_at = now()
    WHERE id = v_invitation.id;

    RETURN pg_catalog.jsonb_build_object(
        'success', true,
        'role', v_role_key,
        'message', 'Invitación aceptada correctamente.'
    );

END;
$function$;

create or replace function public.claim_invitation_notifications(p_batch_size integer default 10)
 returns table(notification_id uuid, invitation_request_id uuid, notification_type text, recipient_email text, attempt_number integer)
 language plpgsql
 security definer
 set search_path to ''
as $function$
BEGIN
    IF p_batch_size IS NULL OR p_batch_size < 1 OR p_batch_size > 50 THEN
        RAISE EXCEPTION 'El tamaño del lote debe estar entre 1 y 50.';
    END IF;

    RETURN QUERY
    WITH selected_notifications AS (
        SELECT n.id
        FROM public.invitation_notifications n
        WHERE (
            n.status IN ('pending', 'failed')
            AND n.next_attempt_at <= now()
            AND n.attempts < 5
        )
        OR (
            n.status = 'processing'
            AND n.processing_started_at < now() - interval '15 minutes'
            AND n.attempts < 5
        )
        ORDER BY n.created_at ASC
        LIMIT p_batch_size
        FOR UPDATE SKIP LOCKED
    )
    UPDATE public.invitation_notifications n
    SET
        status = 'processing',
        attempts = n.attempts + 1,
        processing_started_at = now(),
        last_attempt_at = now(),
        updated_at = now(),
        error_message = NULL
    FROM selected_notifications s
    WHERE n.id = s.id
    RETURNING
        n.id,
        n.invitation_request_id,
        n.notification_type,
        n.recipient_email,
        n.attempts;
END;
$function$;

create or replace function public.create_district(p_name text, p_description text, p_code text)
 returns public.districts
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    new_district public.districts;
    clean_name text;
    clean_code text;
    district_number_text text;
    district_number integer;
BEGIN
    -- Autenticación
    IF auth.uid() IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión para realizar esta operación.';
    END IF;

    -- Autorización
    IF NOT public.has_role('national_admin') THEN
        RAISE EXCEPTION 'No tienes permisos para crear distritos.';
    END IF;

    -- Validar nombre
    clean_name := NULLIF(TRIM(p_name), '');

    IF clean_name IS NULL THEN
        RAISE EXCEPTION 'El nombre del distrito es obligatorio.';
    END IF;

    IF LENGTH(clean_name) > 150 THEN
        RAISE EXCEPTION 'El nombre no puede superar 150 caracteres.';
    END IF;

    -- Reconocer 34 o Distrito 34
    district_number_text := (
        pg_catalog.regexp_match(
            clean_name,
            '^[[:space:]]*(?:distrito[[:space:]]*)?([0-9]+)[[:space:]]*$',
            'i'
        )
    )[1];

    IF district_number_text IS NOT NULL THEN

        district_number := district_number_text::integer;

        IF district_number < 1 OR district_number > 35 THEN
            RAISE EXCEPTION
                'Los distritos numerados deben estar entre 1 y 35.';
        END IF;

        clean_code := LPAD(district_number::text, 2, '0');

    ELSE

        -- Código interno automático para casos especiales
        clean_code := 'DIST-' ||
            UPPER(
                SUBSTRING(
                    REPLACE(
                        pg_catalog.gen_random_uuid()::text,
                        '-',
                        ''
                    ),
                    1,
                    20
                )
            );

    END IF;

    -- Evitar registros simultáneos
    PERFORM pg_catalog.pg_advisory_xact_lock(34135, 1);

    -- Evitar distritos duplicados
    IF EXISTS (
        SELECT 1
        FROM public.districts d
        WHERE d.code = clean_code
    ) THEN
        RAISE EXCEPTION
            'El distrito % ya está registrado.',
            clean_name;
    END IF;

    -- Evitar casos especiales duplicados
    IF district_number_text IS NULL AND EXISTS (
        SELECT 1
        FROM public.districts d
        WHERE LOWER(TRIM(d.name)) = LOWER(clean_name)
    ) THEN
        RAISE EXCEPTION
            'El caso especial % ya está registrado.',
            clean_name;
    END IF;

    -- Crear registro
    INSERT INTO public.districts (
        name,
        code,
        description
    )
    VALUES (
        clean_name,
        clean_code,
        NULL
    )
    RETURNING * INTO new_district;

    RETURN new_district;
END;
$function$;

create or replace function public.create_district(p_name text, p_description text default null::text)
 returns public.districts
 language plpgsql
 security definer
 set search_path to ''
as $function$
BEGIN
    RETURN public.create_district(
        p_name,
        p_description,
        NULL
    );
END;
$function$;

create or replace function public.get_membership_transfer_area_reviews(p_status text default 'pending'::text)
 returns table(review_id uuid, transfer_id uuid, area_membership_id uuid, area_id uuid, area_name text, area_position text, member_name text, member_phone text, from_congregation_name text, from_district_name text, to_congregation_name text, to_district_name text, review_status text, reviewed_by uuid, reviewer_name text, reviewed_at timestamp with time zone, observations text, transfer_date timestamp with time zone, review_created_at timestamp with time zone)
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_actor_id uuid;
    v_is_national_admin boolean;
BEGIN
    v_actor_id := auth.uid();

    IF v_actor_id IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión.';
    END IF;

    IF p_status IS NULL
       OR p_status NOT IN ('pending', 'maintained', 'ended', 'all')
    THEN
        RAISE EXCEPTION 'El filtro de estado no es válido.';
    END IF;

    -- Verificar perfil activo.
    PERFORM 1
    FROM public.profiles p
    WHERE p.id = v_actor_id
      AND p.status = 'active'
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Tu perfil no está activo o no existe.';
    END IF;

    -- Bloquear asignaciones de roles pertinentes.
    PERFORM 1
    FROM public.user_role_assignments ura
    JOIN public.roles r
        ON r.id = ura.role_id
    WHERE ura.user_id = v_actor_id
      AND r.role_key IN (
          'national_admin',
          'district_coordinator',
          'area_coordinator'
      )
    FOR SHARE OF ura;

    v_is_national_admin := public.has_role('national_admin');

    -- Verificar autorización distrital.
    IF NOT v_is_national_admin
       AND NOT EXISTS (
           SELECT 1
           FROM public.districts d
           WHERE public.can_manage_district(d.id)
       )
    THEN
        RAISE EXCEPTION
            'No tienes autorización para consultar estas revisiones.';
    END IF;

    RETURN QUERY
    SELECT
        ar.id,
        ar.transfer_id,
        ar.area_membership_id,
        ar.area_id,
        a.name,
        ar.position_snapshot,
        member_profile.full_name,
        member_profile.phone,
        origin_congregation.name,
        origin_district.name,
        destination_congregation.name,
        destination_district.name,
        ar.status,
        ar.reviewed_by,
        reviewer.full_name,
        ar.reviewed_at,
        ar.observations,
        mt.created_at,
        ar.created_at

    FROM public.membership_transfer_area_reviews ar

    JOIN public.membership_transfers mt
        ON mt.id = ar.transfer_id

    JOIN public.memberships m
        ON m.id = mt.membership_id

    JOIN public.profiles member_profile
        ON member_profile.id = m.user_id

    JOIN public.areas a
        ON a.id = ar.area_id

    JOIN public.congregations origin_congregation
        ON origin_congregation.id = mt.from_congregation_id

    JOIN public.districts origin_district
        ON origin_district.id = mt.from_district_id

    JOIN public.congregations destination_congregation
        ON destination_congregation.id = mt.to_congregation_id

    JOIN public.districts destination_district
        ON destination_district.id = mt.to_district_id

    LEFT JOIN public.profiles reviewer
        ON reviewer.id = ar.reviewed_by

    WHERE
        (p_status = 'all' OR ar.status = p_status)
        AND (
            v_is_national_admin
            OR public.can_manage_district(mt.from_district_id)
            OR public.can_manage_district(mt.to_district_id)
        )

    ORDER BY
        CASE
            WHEN ar.status = 'pending' THEN 0
            ELSE 1
        END,
        ar.created_at DESC

    LIMIT 200;
END;
$function$;

create or replace function public.get_membership_transfer_history()
 returns table(transfer_id uuid, membership_id uuid, member_name text, member_phone text, from_congregation_id uuid, from_congregation_name text, from_district_id uuid, from_district_name text, to_congregation_id uuid, to_congregation_name text, to_district_id uuid, to_district_name text, performed_by uuid, performed_by_name text, observations text, created_at timestamp with time zone, total_area_reviews bigint, pending_area_reviews bigint)
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_actor_id uuid;
    v_is_national_admin boolean;
BEGIN
    v_actor_id := auth.uid();

    IF v_actor_id IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión.';
    END IF;

    -- Verificar que el perfil esté activo.
    PERFORM 1
    FROM public.profiles p
    WHERE p.id = v_actor_id
      AND p.status = 'active'
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Tu perfil no está activo o no existe.';
    END IF;

    -- Bloquear las asignaciones relevantes.
    PERFORM 1
    FROM public.user_role_assignments ura
    JOIN public.roles r ON r.id = ura.role_id
    WHERE ura.user_id = v_actor_id
      AND r.role_key IN (
          'national_admin',
          'district_coordinator',
          'area_coordinator'
      )
    FOR SHARE OF ura;

    v_is_national_admin := public.has_role('national_admin');

    -- Verificar que tenga acceso al menos a un distrito.
    IF NOT v_is_national_admin
       AND NOT EXISTS (
           SELECT 1
           FROM public.districts d
           WHERE public.can_manage_district(d.id)
       )
    THEN
        RAISE EXCEPTION
            'No tienes autorización para consultar traslados.';
    END IF;

    RETURN QUERY
    SELECT
        mt.id,
        mt.membership_id,
        member_profile.full_name,
        member_profile.phone,
        mt.from_congregation_id,
        origin_congregation.name,
        mt.from_district_id,
        origin_district.name,
        mt.to_congregation_id,
        destination_congregation.name,
        mt.to_district_id,
        destination_district.name,
        mt.performed_by,
        actor_profile.full_name,
        mt.observations,
        mt.created_at,

        (
            SELECT COUNT(*)
            FROM public.membership_transfer_area_reviews ar
            WHERE ar.transfer_id = mt.id
        ),

        (
            SELECT COUNT(*)
            FROM public.membership_transfer_area_reviews ar
            WHERE ar.transfer_id = mt.id
              AND ar.status = 'pending'
        )

    FROM public.membership_transfers mt

    JOIN public.memberships m
        ON m.id = mt.membership_id

    JOIN public.profiles member_profile
        ON member_profile.id = m.user_id

    JOIN public.congregations origin_congregation
        ON origin_congregation.id = mt.from_congregation_id

    JOIN public.districts origin_district
        ON origin_district.id = mt.from_district_id

    JOIN public.congregations destination_congregation
        ON destination_congregation.id = mt.to_congregation_id

    JOIN public.districts destination_district
        ON destination_district.id = mt.to_district_id

    LEFT JOIN public.profiles actor_profile
        ON actor_profile.id = mt.performed_by

    WHERE
        v_is_national_admin
        OR public.can_manage_district(mt.from_district_id)
        OR public.can_manage_district(mt.to_district_id)

    ORDER BY mt.created_at DESC
    LIMIT 100;

END;
$function$;

create or replace function public.review_invitation_request(p_request_id uuid, p_decision text, p_decision_note text default null::text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    request_record public.invitation_requests%ROWTYPE;
    invitation_record public.invitations%ROWTYPE;
    reviewer_id uuid;
    notification_kind text;
BEGIN
    reviewer_id := (SELECT auth.uid());

    IF reviewer_id IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión para revisar solicitudes.';
    END IF;

    IF p_decision NOT IN ('approved', 'rejected') THEN
        RAISE EXCEPTION 'La decisión indicada no es válida.';
    END IF;

    -- Buscar y bloquear la solicitud.
    SELECT *
    INTO request_record
    FROM public.invitation_requests
    WHERE id = p_request_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'La solicitud no existe.';
    END IF;

    IF request_record.status <> 'pending' THEN
        RAISE EXCEPTION 'Esta solicitud ya fue revisada.';
    END IF;

    -- Obtener la invitación relacionada.
    SELECT *
    INTO invitation_record
    FROM public.invitations
    WHERE id = request_record.invitation_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'La invitación relacionada no existe.';
    END IF;

    -- Validar el alcance administrativo.
    IF NOT (
        public.has_role('national_admin', NULL)
        OR (
            invitation_record.district_id IS NOT NULL
            AND public.can_manage_district(
                invitation_record.district_id
            )
        )
    ) THEN
        RAISE EXCEPTION
            'No tienes permisos para revisar esta solicitud.';
    END IF;

    -- Actualizar la decisión.
    UPDATE public.invitation_requests
    SET
        status = p_decision,
        decision_note = nullif(trim(p_decision_note), ''),
        reviewed_by = reviewer_id,
        reviewed_at = now()
    WHERE id = p_request_id;

    -- Determinar el tipo de notificación.
    notification_kind := CASE
        WHEN p_decision = 'approved'
            THEN 'request_approved'
        ELSE 'request_rejected'
    END;

    -- Registrar el correo pendiente en la cola.
    INSERT INTO public.invitation_notifications (
        invitation_request_id,
        notification_type,
        recipient_email,
        status
    )
    VALUES (
        request_record.id,
        notification_kind,
        request_record.email,
        'pending'
    )
    ON CONFLICT (
        invitation_request_id,
        notification_type
    )
    DO NOTHING;

    RETURN jsonb_build_object(
        'success', true,
        'request_id', p_request_id,
        'status', p_decision,
        'notification', notification_kind,
        'reviewed_by', reviewer_id,
        'message',
        CASE
            WHEN p_decision = 'approved'
                THEN 'Solicitud aprobada.'
            ELSE 'Solicitud rechazada.'
        END
    );
END;
$function$;

create or replace function public.search_memberships_for_transfer(p_search text)
 returns table(membership_id uuid, full_name text, phone text, congregation_id uuid, congregation_name text, district_id uuid, district_name text, active_area_assignments bigint)
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_actor uuid;
    v_profile_status text;
    v_is_national_admin boolean := false;
BEGIN
    v_actor := auth.uid();

    IF v_actor IS NULL THEN
        RAISE EXCEPTION 'Usuario no autenticado.'
            USING ERRCODE = '42501';
    END IF;

    -- Bloquear el perfil mientras dure la operación.
    SELECT p.status
    INTO v_profile_status
    FROM public.profiles p
    WHERE p.id = v_actor
    FOR SHARE;

    IF NOT FOUND OR v_profile_status <> 'active' THEN
        RAISE EXCEPTION 'El perfil no existe o está inactivo.'
            USING ERRCODE = '42501';
    END IF;

    IF p_search IS NULL OR length(btrim(p_search)) < 2 THEN
        RAISE EXCEPTION 'Ingresa al menos dos caracteres para buscar.';
    END IF;

    -- Bloquear asignaciones de roles durante la autorización.
    PERFORM ura.id
    FROM public.user_role_assignments ura
    WHERE ura.user_id = v_actor
    FOR SHARE OF ura;

    SELECT public.has_role('national_admin')
    INTO v_is_national_admin;

    -- Verificar acceso administrativo.
    IF NOT v_is_national_admin
       AND NOT EXISTS (
           SELECT 1
           FROM public.districts d
           WHERE public.can_manage_district(d.id)
       )
    THEN
        RAISE EXCEPTION
            'No tienes autorización para consultar membresías.'
            USING ERRCODE = '42501';
    END IF;

    RETURN QUERY
    SELECT
        m.id,
        p.full_name,
        p.phone,
        c.id,
        c.name,
        d.id,
        d.name,
        (
            SELECT COUNT(*)
            FROM public.area_memberships am
            WHERE am.membership_id = m.id
              AND am.status = 'active'
        )
    FROM public.memberships m
    JOIN public.profiles p
        ON p.id = m.user_id
    JOIN public.congregations c
        ON c.id = m.congregation_id
    JOIN public.districts d
        ON d.id = c.district_id
    WHERE m.member_status = 'active'
      AND p.status = 'active'
      AND (
          p.full_name ILIKE '%' || btrim(p_search) || '%'
          OR COALESCE(p.phone, '') ILIKE '%' || btrim(p_search) || '%'
      )
      AND (
          v_is_national_admin
          OR public.can_manage_district(d.id)
      )
    ORDER BY p.full_name
    LIMIT 50;
END;
$function$;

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

    -- 17. Marcar invitación como utilizada.
    UPDATE public.invitations
    SET accepted_at = pg_catalog.now()
    WHERE id = invitation_record.id
      AND accepted_at IS NULL;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'No se pudo registrar la utilización de la invitación.';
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

create or replace function public.resolve_membership_transfer_area_review(p_review_id uuid, p_decision text, p_observations text default null::text)
 returns uuid
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_actor_id uuid;
    v_is_national_admin boolean;

    v_transfer_id uuid;
    v_from_district_id uuid;
    v_to_district_id uuid;

    v_area_membership_id uuid;
    v_membership_id uuid;
    v_area_id uuid;
    v_area_membership_district_id uuid;
    v_area_membership_status text;

    v_review_status text;
BEGIN
    v_actor_id := auth.uid();

    IF v_actor_id IS NULL THEN
        RAISE EXCEPTION 'Debes iniciar sesión.';
    END IF;

    IF p_review_id IS NULL THEN
        RAISE EXCEPTION 'Debes indicar la revisión.';
    END IF;

    IF p_decision IS NULL
       OR p_decision NOT IN ('maintained', 'ended')
    THEN
        RAISE EXCEPTION
            'La decisión debe ser maintained o ended.';
    END IF;

    IF length(COALESCE(p_observations, '')) > 2000 THEN
        RAISE EXCEPTION
            'Las observaciones no pueden superar 2000 caracteres.';
    END IF;

    -- Verificar perfil activo.
    PERFORM 1
    FROM public.profiles p
    WHERE p.id = v_actor_id
      AND p.status = 'active'
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'Tu perfil no está activo o no existe.';
    END IF;

    -- Bloquear asignaciones de roles pertinentes.
    PERFORM 1
    FROM public.user_role_assignments ura
    JOIN public.roles r
        ON r.id = ura.role_id
    WHERE ura.user_id = v_actor_id
      AND r.role_key IN (
          'national_admin',
          'district_coordinator',
          'area_coordinator'
      )
    FOR SHARE OF ura;

    v_is_national_admin := public.has_role('national_admin');

    -- Verificar autorización distrital.
    IF NOT v_is_national_admin
       AND NOT EXISTS (
           SELECT 1
           FROM public.districts d
           WHERE public.can_manage_district(d.id)
       )
    THEN
        RAISE EXCEPTION
            'No tienes autorización para resolver revisiones.';
    END IF;

    -- Bloquear revisión y obtener información del traslado.
    SELECT
        ar.transfer_id,
        ar.area_membership_id,
        ar.status,
        mt.from_district_id,
        mt.to_district_id
    INTO
        v_transfer_id,
        v_area_membership_id,
        v_review_status,
        v_from_district_id,
        v_to_district_id
    FROM public.membership_transfer_area_reviews ar
    JOIN public.membership_transfers mt
        ON mt.id = ar.transfer_id
    WHERE ar.id = p_review_id
    FOR UPDATE OF ar;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'La revisión solicitada no existe.';
    END IF;

    IF v_review_status <> 'pending' THEN
        RAISE EXCEPTION
            'Esta revisión ya fue resuelta.';
    END IF;

    -- Verificar que el traslado involucre un distrito
    -- administrado por el usuario.
    IF NOT v_is_national_admin
       AND NOT (
           public.can_manage_district(v_from_district_id)
           OR public.can_manage_district(v_to_district_id)
       )
    THEN
        RAISE EXCEPTION
            'El traslado no pertenece a tu ámbito distrital.';
    END IF;

    -- Bloquear la asignación y recuperar su ámbito actual.
    SELECT
        am.status,
        am.district_id,
        am.membership_id,
        am.area_id
    INTO
        v_area_membership_status,
        v_area_membership_district_id,
        v_membership_id,
        v_area_id
    FROM public.area_memberships am
    WHERE am.id = v_area_membership_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'La asignación de área asociada ya no existe.';
    END IF;

    -- Comprobar que la asignación todavía pertenece
    -- al distrito de origen del traslado.
    IF v_area_membership_district_id
       IS DISTINCT FROM v_from_district_id
    THEN
        RAISE EXCEPTION
            'El distrito de la asignación no coincide con el distrito de origen del traslado.';
    END IF;

    IF v_area_membership_status <> 'active' THEN
        RAISE EXCEPTION
            'La asignación de área ya no está activa.';
    END IF;

    -- Si se mantiene, comprobar que no exista
    -- otra asignación para esa área en destino.
    IF p_decision = 'maintained' THEN

        IF EXISTS (
            SELECT 1
            FROM public.area_memberships am
            WHERE am.membership_id = v_membership_id
              AND am.area_id = v_area_id
              AND am.district_id = v_to_district_id
              AND am.id <> v_area_membership_id
        ) THEN
            RAISE EXCEPTION
                'Ya existe una asignación de esta persona en la misma área del distrito de destino. Revisa ese registro antes de resolver el traslado.';
        END IF;

        -- Mantener la responsabilidad y cambiar su distrito.
        UPDATE public.area_memberships
        SET district_id = v_to_district_id
        WHERE id = v_area_membership_id
          AND status = 'active';

    ELSIF p_decision = 'ended' THEN

        -- Finalizar responsabilidad conservando distrito histórico.
        UPDATE public.area_memberships
        SET status = 'inactive'
        WHERE id = v_area_membership_id
          AND status = 'active';

    END IF;

    -- Registrar decisión y trazabilidad.
    UPDATE public.membership_transfer_area_reviews
    SET
        status = p_decision,
        reviewed_by = v_actor_id,
        reviewed_at = now(),
        observations = NULLIF(btrim(p_observations), '')
    WHERE id = p_review_id;

    RETURN p_review_id;
END;
$function$;

create or replace function public.submit_invitation_request_v2(p_token_hash text, p_full_name text, p_email text, p_phone text, p_date_of_birth date, p_requested_congregation_id uuid, p_requested_role_id uuid default null::uuid)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    invitation_record public.invitations%ROWTYPE;
    request_id uuid;
    normalized_email text;
    normalized_phone text;
    requested_role_key text;
    member_role_id uuid;
    congregation_record public.congregations%ROWTYPE;
BEGIN
    -- Validaciones básicas.
    IF p_token_hash IS NULL OR length(p_token_hash) < 32 THEN
        RAISE EXCEPTION 'Enlace de invitación inválido.';
    END IF;

    IF p_full_name IS NULL OR length(trim(p_full_name)) < 2 THEN
        RAISE EXCEPTION 'Ingresa tu nombre completo.';
    END IF;

    normalized_email := lower(trim(p_email));

    IF normalized_email IS NULL
       OR normalized_email !~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$' THEN
        RAISE EXCEPTION 'Ingresa un correo electrónico válido.';
    END IF;

    normalized_phone := nullif(trim(p_phone), '');

    IF normalized_phone IS NULL
       OR length(regexp_replace(normalized_phone, '[^0-9]', '', 'g')) < 7
       OR length(regexp_replace(normalized_phone, '[^0-9]', '', 'g')) > 20 THEN
        RAISE EXCEPTION 'Ingresa un número de WhatsApp válido.';
    END IF;

    IF p_date_of_birth IS NULL
       OR p_date_of_birth > CURRENT_DATE THEN
        RAISE EXCEPTION 'Ingresa una fecha de nacimiento válida.';
    END IF;

    IF p_requested_congregation_id IS NULL THEN
        RAISE EXCEPTION 'Selecciona tu congregación.';
    END IF;

    -- Buscar y bloquear la invitación.
    SELECT *
    INTO invitation_record
    FROM public.invitations
    WHERE token_hash = p_token_hash
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'El enlace de invitación no existe.';
    END IF;

    IF invitation_record.revoked_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación fue revocada.';
    END IF;

    IF invitation_record.accepted_at IS NOT NULL THEN
        RAISE EXCEPTION 'Esta invitación ya fue utilizada.';
    END IF;

    IF invitation_record.expires_at <= now() THEN
        RAISE EXCEPTION 'Esta invitación ha vencido.';
    END IF;

    IF invitation_record.invitation_type NOT IN ('guest', 'decom_member') THEN
        RAISE EXCEPTION 'Este enlace no admite este tipo de solicitud.';
    END IF;

    -- Verificar que el distrito esté activo.
    IF NOT EXISTS (
        SELECT 1
        FROM public.districts d
        WHERE d.id = invitation_record.district_id
          AND d.status = 'active'
    ) THEN
        RAISE EXCEPTION 'El distrito de esta invitación no está disponible.';
    END IF;

    -- Verificar congregación activa y perteneciente al distrito.
    SELECT *
    INTO congregation_record
    FROM public.congregations c
    WHERE c.id = p_requested_congregation_id
      AND c.district_id = invitation_record.district_id
      AND c.status = 'active';

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'La congregación seleccionada no está activa o no pertenece al distrito de la invitación.';
    END IF;

    -- Invitados: rol base Integrante.
    IF invitation_record.invitation_type = 'guest' THEN
        IF p_requested_role_id IS NOT NULL THEN
            RAISE EXCEPTION
                'Los invitados no pueden seleccionar un rol institucional.';
        END IF;

        SELECT r.id
        INTO member_role_id
        FROM public.roles r
        WHERE r.role_key = 'member';

        IF member_role_id IS NULL THEN
            RAISE EXCEPTION 'No se encontró el rol base Integrante.';
        END IF;

        p_requested_role_id := member_role_id;
    END IF;

    -- Miembros de DECOM: rol institucional sujeto a aprobación.
    IF invitation_record.invitation_type = 'decom_member' THEN
        IF p_requested_role_id IS NULL THEN
            RAISE EXCEPTION 'Selecciona el rol institucional que deseas solicitar.';
        END IF;

        SELECT r.role_key
        INTO requested_role_key
        FROM public.roles r
        WHERE r.id = p_requested_role_id;

        IF requested_role_key IS NULL THEN
            RAISE EXCEPTION 'El rol seleccionado no existe.';
        END IF;

        IF requested_role_key NOT IN (
            'district_coordinator',
            'area_coordinator'
        ) THEN
            RAISE EXCEPTION
                'El rol seleccionado no está permitido para esta solicitud.';
        END IF;
    END IF;

    -- Evitar solicitudes duplicadas.
    IF EXISTS (
        SELECT 1
        FROM public.invitation_requests ir
        WHERE ir.invitation_id = invitation_record.id
          AND lower(trim(ir.email)) = normalized_email
    ) THEN
        RAISE EXCEPTION
            'Ya existe una solicitud con este correo para esta invitación.';
    END IF;

    -- Registrar solicitud completa.
    INSERT INTO public.invitation_requests (
        invitation_id,
        full_name,
        email,
        phone,
        date_of_birth,
        requested_congregation_id,
        requested_role_id,
        status
    )
    VALUES (
        invitation_record.id,
        trim(p_full_name),
        normalized_email,
        normalized_phone,
        p_date_of_birth,
        p_requested_congregation_id,
        p_requested_role_id,
        'pending'
    )
    RETURNING id INTO request_id;

    -- Registrar notificación de recepción en la misma transacción.
    INSERT INTO public.invitation_notifications (
        invitation_request_id,
        notification_type,
        recipient_email,
        status
    )
    VALUES (
        request_id,
        'request_received',
        normalized_email,
        'pending'
    )
    ON CONFLICT (
        invitation_request_id,
        notification_type
    )
    DO NOTHING;

    RETURN jsonb_build_object(
        'success', true,
        'request_id', request_id,
        'status', 'pending',
        'notification', 'request_received',
        'message',
        'Tu solicitud fue registrada y está pendiente de revisión.'
    );
END;
$function$;

create or replace function public.transfer_membership(p_membership_id uuid, p_to_congregation_id uuid, p_observations text default null::text)
 returns uuid
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    v_actor uuid;
    v_profile_status text;
    v_member_profile_status text;

    v_user_id uuid;
    v_from_congregation_id uuid;
    v_member_status text;

    v_from_district_id uuid;
    v_to_district_id uuid;

    v_is_national_admin boolean := false;

    v_transfer_id uuid;
BEGIN
    -- 1. Identidad y estado del ejecutor.
    v_actor := auth.uid();

    IF v_actor IS NULL THEN
        RAISE EXCEPTION 'Usuario no autenticado.'
            USING ERRCODE = '42501';
    END IF;

    SELECT p.status
    INTO v_profile_status
    FROM public.profiles p
    WHERE p.id = v_actor
    FOR SHARE;

    IF NOT FOUND OR v_profile_status <> 'active' THEN
        RAISE EXCEPTION
            'El perfil del ejecutor no existe o está inactivo.'
            USING ERRCODE = '42501';
    END IF;

    -- 2. Bloquear membresía.
    SELECT
        m.user_id,
        m.congregation_id,
        m.member_status
    INTO
        v_user_id,
        v_from_congregation_id,
        v_member_status
    FROM public.memberships m
    WHERE m.id = p_membership_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'No se encontró la membresía indicada.';
    END IF;

    IF v_member_status <> 'active' THEN
        RAISE EXCEPTION
            'Solo se pueden trasladar membresías activas.';
    END IF;

    -- 3. Comprobar estado del perfil del creyente.
    SELECT p.status
    INTO v_member_profile_status
    FROM public.profiles p
    WHERE p.id = v_user_id
    FOR SHARE;

    IF NOT FOUND OR v_member_profile_status <> 'active' THEN
        RAISE EXCEPTION
            'No se puede trasladar un perfil inexistente o suspendido.';
    END IF;

    -- 4. Congregación de origen.
    SELECT c.district_id
    INTO v_from_district_id
    FROM public.congregations c
    WHERE c.id = v_from_congregation_id
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'No se encontró la congregación de origen.';
    END IF;

    -- 5. Congregación de destino.
    SELECT c.district_id
    INTO v_to_district_id
    FROM public.congregations c
    WHERE c.id = p_to_congregation_id
      AND c.status = 'active'
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'La congregación de destino no existe o está inactiva.';
    END IF;

    IF p_to_congregation_id = v_from_congregation_id THEN
        RAISE EXCEPTION
            'La congregación de destino debe ser diferente a la actual.';
    END IF;

    -- 6. Distrito de destino.
    PERFORM 1
    FROM public.districts d
    WHERE d.id = v_to_district_id
      AND d.status = 'active'
    FOR SHARE;

    IF NOT FOUND THEN
        RAISE EXCEPTION
            'El distrito de destino no existe o está inactivo.';
    END IF;

    -- 7. Bloquear asignaciones de roles del ejecutor.
    PERFORM ura.id
    FROM public.user_role_assignments ura
    WHERE ura.user_id = v_actor
    FOR SHARE OF ura;

    -- 8. Comprobar administración nacional.
    SELECT public.has_role('national_admin')
    INTO v_is_national_admin;

    -- 9. Verificar autorización sobre el distrito de origen.
    IF NOT v_is_national_admin
       AND NOT public.can_manage_district(v_from_district_id)
    THEN
        RAISE EXCEPTION
            'No tienes autorización para realizar este traslado.'
            USING ERRCODE = '42501';
    END IF;

    -- 10. Todos los administradores distritales,
    -- incluido el comité, solo pueden trasladar
    -- dentro de su propio distrito.
    IF NOT v_is_national_admin
       AND v_from_district_id <> v_to_district_id
    THEN
        RAISE EXCEPTION
            'La administración distrital solo puede trasladar creyentes dentro de su distrito.'
            USING ERRCODE = '42501';
    END IF;

    -- 11. Evitar membresías duplicadas.
    IF EXISTS (
        SELECT 1
        FROM public.memberships m
        WHERE m.user_id = v_user_id
          AND m.congregation_id = p_to_congregation_id
    ) THEN
        RAISE EXCEPTION
            'El creyente ya tiene una membresía en la congregación de destino.';
    END IF;

    -- 12. Registrar historial.
    INSERT INTO public.membership_transfers (
        membership_id,
        from_congregation_id,
        to_congregation_id,
        from_district_id,
        to_district_id,
        performed_by,
        observations
    )
    VALUES (
        p_membership_id,
        v_from_congregation_id,
        p_to_congregation_id,
        v_from_district_id,
        v_to_district_id,
        v_actor,
        NULLIF(btrim(p_observations), '')
    )
    RETURNING id INTO v_transfer_id;

    -- 13. Actualizar la membresía existente.
    UPDATE public.memberships
    SET congregation_id = p_to_congregation_id
    WHERE id = p_membership_id;

    -- 14. Crear revisiones pendientes de asignaciones a áreas.
    INSERT INTO public.membership_transfer_area_reviews (
        transfer_id,
        area_membership_id,
        area_id,
        position_snapshot,
        status
    )
    SELECT
        v_transfer_id,
        am.id,
        am.area_id,
        am.position,
        'pending'
    FROM public.area_memberships am
    WHERE am.membership_id = p_membership_id
      AND am.status = 'active'
    ON CONFLICT (transfer_id, area_membership_id)
    DO NOTHING;

    RETURN v_transfer_id;
END;
$function$;

-- Permisos de ejecución (como en producción)
revoke all on function public.accept_invitation(text) from public, anon;
grant execute on function public.accept_invitation(text) to authenticated, service_role;
revoke all on function public.activate_approved_invitation(uuid) from public, anon;
grant execute on function public.activate_approved_invitation(uuid) to authenticated, service_role;
revoke all on function public.claim_invitation_notifications(integer) from public, anon, authenticated;
grant execute on function public.claim_invitation_notifications(integer) to service_role;
revoke all on function public.create_district(text, text) from public, anon;
grant execute on function public.create_district(text, text) to authenticated, service_role;
revoke all on function public.create_district(text, text, text) from public, anon;
grant execute on function public.create_district(text, text, text) to authenticated, service_role;
revoke all on function public.get_membership_transfer_area_reviews(text) from public, anon;
grant execute on function public.get_membership_transfer_area_reviews(text) to authenticated, service_role;
revoke all on function public.get_membership_transfer_history() from public, anon;
grant execute on function public.get_membership_transfer_history() to authenticated, service_role;
revoke all on function public.resolve_membership_transfer_area_review(uuid, text, text) from public, anon;
grant execute on function public.resolve_membership_transfer_area_review(uuid, text, text) to authenticated, service_role;
revoke all on function public.review_invitation_request(uuid, text, text) from public, anon;
grant execute on function public.review_invitation_request(uuid, text, text) to authenticated, service_role;
revoke all on function public.search_memberships_for_transfer(text) from public, anon;
grant execute on function public.search_memberships_for_transfer(text) to authenticated, service_role;
revoke all on function public.submit_invitation_request_v2(text, text, text, text, date, uuid, uuid) from public, anon, authenticated;
grant execute on function public.submit_invitation_request_v2(text, text, text, text, date, uuid, uuid) to service_role;
revoke all on function public.transfer_membership(uuid, uuid, text) from public, anon;
grant execute on function public.transfer_membership(uuid, uuid, text) to authenticated, service_role;
