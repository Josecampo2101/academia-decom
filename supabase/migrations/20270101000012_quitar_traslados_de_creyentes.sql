-- Quitar el traslado de creyentes (reubicación de congregación).
-- Decisión del responsable: la función ya no existe en la plataforma (la pantalla se retiró en el PR #77).
-- Producción tenía 0 traslados y 0 revisiones de área al momento de escribir esta migración.
-- NO se toca el registro de acciones críticas: el valor 'membership_transferred' sigue permitido
-- para no invalidar eventos históricos ni la restricción de esa tabla.

-- 1) Funciones públicas (RPC) del traslado
drop function if exists public.transfer_membership(uuid, uuid, text);
drop function if exists public.search_memberships_for_transfer(text);
drop function if exists public.get_membership_transfer_history();
drop function if exists public.get_membership_transfer_area_reviews(text);
drop function if exists public.resolve_membership_transfer_area_review(uuid, text, text);

-- 2) Disparador y función interna del registro crítico (el trigger muere con la tabla, se quita explícito)
drop trigger if exists membership_transfers_critical_log on public.membership_transfers;
drop function if exists private.log_membership_transfer();

-- 3) Tablas (primero la dependiente)
drop table if exists public.membership_transfer_area_reviews;
drop table if exists public.membership_transfers;
