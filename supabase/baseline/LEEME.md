# Baseline para armar Staging / desarrollo desde cero

Producción ya existe; estos archivos son solo para crear un Supabase vacío (Staging).
Las tablas base (distritos, congregaciones, perfiles, roles, membresías, invitaciones, traslados) nunca estuvieron en Git:
se extrajeron de producción **en solo lectura** el 2026-12-02.

Orden de aplicación en un proyecto vacío:
1. `01_tablas_base.sql`
2. `02_funciones_base.sql`
3. `02b_rpc_legado_y_roles.sql`
4. Todas las migraciones de `supabase/migrations/` en orden de nombre.
5. Pendiente: políticas y permisos de las tablas base (04) y 12 funciones de ingreso/traslados
   (accept_invitation, activate_approved_invitation, claim_invitation_notifications, create_district,
   get_membership_transfer_area_reviews, get_membership_transfer_history, resolve_membership_transfer_area_review,
   review_invitation_request, search_memberships_for_transfer, submit_invitation_request_v2, transfer_membership).

Estado en Staging (yqkqmetvqbpdpqmnagxp), 2026-12-02: aplicados 01, 02, 02b y las migraciones 1 a 6
(hasta `20261111182603_create_academic_catalog_core`). Faltan las migraciones 7 a 66.
