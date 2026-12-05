-- Migración 28: aviso por correo a los coordinadores cuando llega una solicitud de ingreso nueva.
-- Agrega el tipo de notificación 'request_admin_alert' y un disparador que la encola al crearse la solicitud.
-- El envío lo hace la app (misma cola y mismo cron que los demás correos): destinatarios = coordinadores del
-- distrito de la invitación y administradores nacionales. Una fila por solicitud (la restricción UNIQUE se mantiene);
-- recipient_email guarda el correo del solicitante solo por requisito de la tabla y no se usa para este tipo.
-- Solo Staging hasta la orden "aplícalo en producción".

alter table public.invitation_notifications
  drop constraint if exists invitation_notifications_notification_type_check;
alter table public.invitation_notifications
  add constraint invitation_notifications_notification_type_check
  check (notification_type = any (array[
    'request_received'::text, 'request_approved'::text, 'request_rejected'::text, 'request_admin_alert'::text
  ]));

create or replace function private.queue_admin_alert_on_request()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.invitation_notifications (invitation_request_id, notification_type, recipient_email, status)
  values (new.id, 'request_admin_alert', new.email, 'pending')
  on conflict (invitation_request_id, notification_type) do nothing;
  return new;
exception when others then
  -- El aviso interno nunca debe impedir que la persona envíe su solicitud.
  raise warning 'Aviso interno omitido para la solicitud %: %', new.id, sqlerrm;
  return new;
end;
$$;

revoke all on function private.queue_admin_alert_on_request() from public, anon, authenticated;

drop trigger if exists invitation_requests_admin_alert on public.invitation_requests;
create trigger invitation_requests_admin_alert
  after insert on public.invitation_requests
  for each row execute function private.queue_admin_alert_on_request();
