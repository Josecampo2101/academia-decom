-- BASELINE (parte 2b): función heredada que las migraciones posteriores retiran + roles base del sistema.
-- Las migraciones la revocan (20261111100627); debe existir antes de aplicarlas.

create or replace function public.submit_invitation_request(p_token_hash text, p_full_name text, p_email text, p_phone text default null::text)
 returns jsonb
 language plpgsql
 security definer
 set search_path to ''
as $function$
DECLARE
    invitation_record public.invitations%ROWTYPE;
    request_id uuid;
    normalized_email text;
BEGIN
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

    SELECT * INTO invitation_record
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

    IF EXISTS (
        SELECT 1 FROM public.invitation_requests ir
        WHERE ir.invitation_id = invitation_record.id
          AND lower(trim(ir.email)) = normalized_email
    ) THEN
        RAISE EXCEPTION 'Ya existe una solicitud con este correo para esta invitación.';
    END IF;

    INSERT INTO public.invitation_requests (invitation_id, full_name, email, phone, status)
    VALUES (invitation_record.id, trim(p_full_name), normalized_email, nullif(trim(p_phone), ''), 'pending')
    RETURNING id INTO request_id;

    RETURN jsonb_build_object(
        'success', true,
        'request_id', request_id,
        'status', 'pending',
        'message', 'Tu solicitud fue registrada y está pendiente de revisión.'
    );
END;
$function$;

-- Roles base (mismos que producción)
insert into public.roles (role_key, name, description) values
  ('academic_editor', 'Editor académico', 'Gestiona contenidos académicos dentro de los permisos asignados.'),
  ('area_coordinator', 'Coordinación de área', 'Coordina el trabajo de un área dentro del ámbito asignado.'),
  ('district_coordinator', 'Coordinación distrital', 'Administra integrantes y seguimiento dentro de su distrito.'),
  ('local_responsible', 'Responsable local', 'Responsabilidad operativa en una congregación, sin administración general de cuentas.'),
  ('member', 'Integrante', 'Accede a su formación, perfil y actividades.'),
  ('national_admin', 'Administración nacional', 'Administra la estructura institucional y la plataforma a nivel nacional.'),
  ('tutor', 'Tutor', 'Acompaña actividades o participantes que le sean asignados.')
on conflict (role_key) do nothing;
