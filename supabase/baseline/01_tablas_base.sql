-- BASELINE (parte 1): tablas base que existían ANTES de las migraciones de supabase/migrations.
-- Extraído en solo lectura de producción (mfnavhfgjqlscjhuxgkj) el 2026-12-02.
-- Uso: SOLO para armar Staging/desarrollo desde cero. NO aplicar en producción (ya existe).
-- Orden completo: 01_tablas_base → 02_funciones_base → 03_migraciones (supabase/migrations) → 04_politicas_y_permisos_base.

create extension if not exists pgcrypto;
create extension if not exists "uuid-ossp";
create schema if not exists private;

create table public.districts (
  id uuid not null default gen_random_uuid(),
  name text not null,
  code text not null,
  description text,
  status text not null default 'active'::text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table public.areas (
  id uuid not null default gen_random_uuid(),
  name text not null,
  description text,
  status text not null default 'active'::text,
  created_at timestamp with time zone not null default now()
);

create table public.congregations (
  id uuid not null default gen_random_uuid(),
  district_id uuid not null,
  name text not null,
  code text,
  address text,
  city text,
  status text not null default 'active'::text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table public.profiles (
  id uuid not null,
  full_name text,
  phone text,
  avatar_path text,
  status text not null default 'active'::text,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now()
);

create table public.roles (
  id uuid not null default gen_random_uuid(),
  role_key text not null,
  name text not null,
  description text,
  created_at timestamp with time zone not null default now()
);

create table public.memberships (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null,
  congregation_id uuid not null,
  member_status text not null default 'active'::text,
  joined_at timestamp with time zone not null default now(),
  created_at timestamp with time zone not null default now()
);

create table public.area_memberships (
  id uuid not null default gen_random_uuid(),
  membership_id uuid not null,
  area_id uuid not null,
  "position" text,
  status text not null default 'active'::text,
  created_at timestamp with time zone not null default now(),
  district_id uuid not null
);

create table public.user_role_assignments (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null,
  role_id uuid not null,
  district_id uuid,
  congregation_id uuid,
  assigned_by uuid,
  created_at timestamp with time zone not null default now()
);

create table public.invitations (
  id uuid not null default gen_random_uuid(),
  email text,
  congregation_id uuid,
  role_id uuid not null,
  district_id uuid,
  token_hash text not null,
  expires_at timestamp with time zone not null,
  accepted_at timestamp with time zone,
  revoked_at timestamp with time zone,
  invited_by uuid,
  created_at timestamp with time zone not null default now(),
  area_id uuid,
  invitation_type text not null default 'legacy'::text
);

create table public.invitation_requests (
  id uuid not null default gen_random_uuid(),
  invitation_id uuid not null,
  user_id uuid,
  full_name text not null,
  email text not null,
  phone text,
  status text not null default 'pending'::text,
  decision_note text,
  reviewed_by uuid,
  requested_at timestamp with time zone not null default now(),
  reviewed_at timestamp with time zone,
  date_of_birth date,
  requested_congregation_id uuid,
  requested_role_id uuid
);

create table public.invitation_notifications (
  id uuid not null default gen_random_uuid(),
  invitation_request_id uuid not null,
  notification_type text not null,
  recipient_email text not null,
  status text not null default 'pending'::text,
  provider_message_id text,
  error_message text,
  attempts integer not null default 0,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  sent_at timestamp with time zone,
  next_attempt_at timestamp with time zone not null default now(),
  processing_started_at timestamp with time zone,
  last_attempt_at timestamp with time zone
);

create table public.membership_transfers (
  id uuid not null default gen_random_uuid(),
  membership_id uuid not null,
  from_congregation_id uuid not null,
  to_congregation_id uuid not null,
  from_district_id uuid not null,
  to_district_id uuid not null,
  performed_by uuid,
  observations text,
  created_at timestamp with time zone not null default now()
);

create table public.membership_transfer_area_reviews (
  id uuid not null default gen_random_uuid(),
  transfer_id uuid not null,
  area_membership_id uuid not null,
  area_id uuid not null,
  position_snapshot text,
  status text not null default 'pending'::text,
  reviewed_by uuid,
  reviewed_at timestamp with time zone,
  observations text,
  created_at timestamp with time zone not null default now()
);

-- Llaves primarias
alter table public.districts add constraint districts_pkey primary key (id);
alter table public.areas add constraint areas_pkey primary key (id);
alter table public.congregations add constraint congregations_pkey primary key (id);
alter table public.profiles add constraint profiles_pkey primary key (id);
alter table public.roles add constraint roles_pkey primary key (id);
alter table public.memberships add constraint memberships_pkey primary key (id);
alter table public.area_memberships add constraint area_memberships_pkey primary key (id);
alter table public.user_role_assignments add constraint user_role_assignments_pkey primary key (id);
alter table public.invitations add constraint invitations_pkey primary key (id);
alter table public.invitation_requests add constraint invitation_requests_pkey primary key (id);
alter table public.invitation_notifications add constraint invitation_notifications_pkey primary key (id);
alter table public.membership_transfers add constraint membership_transfers_pkey primary key (id);
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_pkey primary key (id);

-- Únicos
alter table public.area_memberships add constraint area_memberships_unique unique (membership_id, area_id, district_id);
alter table public.areas add constraint areas_name_key unique (name);
alter table public.congregations add constraint congregations_district_code_unique unique (district_id, code);
alter table public.districts add constraint districts_code_key unique (code);
alter table public.invitation_notifications add constraint invitation_notifications_unique unique (invitation_request_id, notification_type);
alter table public.invitations add constraint invitations_token_hash_key unique (token_hash);
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_unique unique (transfer_id, area_membership_id);
alter table public.memberships add constraint memberships_user_congregation_unique unique (user_id, congregation_id);
alter table public.roles add constraint roles_role_key_key unique (role_key);

-- Validaciones (check)
alter table public.area_memberships add constraint area_memberships_status_check check ((status = any (array['active'::text, 'inactive'::text])));
alter table public.areas add constraint areas_status_check check ((status = any (array['active'::text, 'inactive'::text])));
alter table public.congregations add constraint congregations_status_check check ((status = any (array['active'::text, 'inactive'::text])));
alter table public.districts add constraint districts_status_check check ((status = any (array['active'::text, 'inactive'::text])));
alter table public.invitation_notifications add constraint invitation_notifications_attempts_check check ((attempts >= 0));
alter table public.invitation_notifications add constraint invitation_notifications_notification_type_check check ((notification_type = any (array['request_received'::text, 'request_approved'::text, 'request_rejected'::text])));
alter table public.invitation_notifications add constraint invitation_notifications_status_check check ((status = any (array['pending'::text, 'processing'::text, 'sent'::text, 'failed'::text])));
alter table public.invitation_requests add constraint invitation_requests_email_check check (((length(trim(both from email)) >= 5) and (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'::text)));
alter table public.invitation_requests add constraint invitation_requests_full_name_check check ((length(trim(both from full_name)) >= 2));
alter table public.invitation_requests add constraint invitation_requests_status_check check ((status = any (array['pending'::text, 'approved'::text, 'rejected'::text])));
alter table public.invitations add constraint invitation_scope_valid check (((congregation_id is null) or (district_id is not null)));
alter table public.invitations add constraint invitations_invitation_type_check check ((invitation_type = any (array['legacy'::text, 'guest'::text, 'decom_member'::text, 'national_admin'::text])));
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_review_data_check check ((((status = 'pending'::text) and (reviewed_at is null)) or ((status = any (array['maintained'::text, 'ended'::text])) and (reviewed_at is not null))));
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_status_check check ((status = any (array['pending'::text, 'maintained'::text, 'ended'::text])));
alter table public.membership_transfers add constraint membership_transfers_different_congregations check ((from_congregation_id <> to_congregation_id));
alter table public.memberships add constraint memberships_member_status_check check ((member_status = any (array['active'::text, 'inactive'::text, 'pending'::text])));
alter table public.profiles add constraint profiles_status_check check ((status = any (array['active'::text, 'suspended'::text])));
alter table public.user_role_assignments add constraint role_scope_valid check ((((district_id is null) and (congregation_id is null)) or ((district_id is not null) and (congregation_id is null)) or ((district_id is not null) and (congregation_id is not null))));

-- Llaves foráneas
alter table public.profiles add constraint profiles_id_fkey foreign key (id) references auth.users(id) on delete cascade;
alter table public.congregations add constraint congregations_district_id_fkey foreign key (district_id) references public.districts(id) on delete restrict;
alter table public.memberships add constraint memberships_congregation_id_fkey foreign key (congregation_id) references public.congregations(id) on delete restrict;
alter table public.memberships add constraint memberships_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;
alter table public.area_memberships add constraint area_memberships_area_id_fkey foreign key (area_id) references public.areas(id) on delete restrict;
alter table public.area_memberships add constraint area_memberships_district_id_fkey foreign key (district_id) references public.districts(id) on delete restrict;
alter table public.area_memberships add constraint area_memberships_membership_id_fkey foreign key (membership_id) references public.memberships(id) on delete cascade;
alter table public.user_role_assignments add constraint user_role_assignments_assigned_by_fkey foreign key (assigned_by) references public.profiles(id) on delete set null;
alter table public.user_role_assignments add constraint user_role_assignments_congregation_id_fkey foreign key (congregation_id) references public.congregations(id) on delete cascade;
alter table public.user_role_assignments add constraint user_role_assignments_district_id_fkey foreign key (district_id) references public.districts(id) on delete cascade;
alter table public.user_role_assignments add constraint user_role_assignments_role_id_fkey foreign key (role_id) references public.roles(id) on delete restrict;
alter table public.user_role_assignments add constraint user_role_assignments_user_id_fkey foreign key (user_id) references public.profiles(id) on delete cascade;
alter table public.invitations add constraint invitations_area_id_fkey foreign key (area_id) references public.areas(id) on delete restrict;
alter table public.invitations add constraint invitations_congregation_id_fkey foreign key (congregation_id) references public.congregations(id) on delete cascade;
alter table public.invitations add constraint invitations_district_id_fkey foreign key (district_id) references public.districts(id) on delete cascade;
alter table public.invitations add constraint invitations_invited_by_fkey foreign key (invited_by) references public.profiles(id) on delete set null;
alter table public.invitations add constraint invitations_role_id_fkey foreign key (role_id) references public.roles(id) on delete restrict;
alter table public.invitation_requests add constraint invitation_requests_invitation_id_fkey foreign key (invitation_id) references public.invitations(id) on delete cascade;
alter table public.invitation_requests add constraint invitation_requests_requested_congregation_fkey foreign key (requested_congregation_id) references public.congregations(id) on delete restrict;
alter table public.invitation_requests add constraint invitation_requests_requested_role_fkey foreign key (requested_role_id) references public.roles(id) on delete restrict;
alter table public.invitation_requests add constraint invitation_requests_reviewed_by_fkey foreign key (reviewed_by) references public.profiles(id) on delete set null;
alter table public.invitation_requests add constraint invitation_requests_user_id_fkey foreign key (user_id) references auth.users(id) on delete set null;
alter table public.invitation_notifications add constraint invitation_notifications_invitation_request_id_fkey foreign key (invitation_request_id) references public.invitation_requests(id) on delete cascade;
alter table public.membership_transfers add constraint membership_transfers_from_congregation_id_fkey foreign key (from_congregation_id) references public.congregations(id) on delete restrict;
alter table public.membership_transfers add constraint membership_transfers_from_district_id_fkey foreign key (from_district_id) references public.districts(id) on delete restrict;
alter table public.membership_transfers add constraint membership_transfers_membership_fk foreign key (membership_id) references public.memberships(id) on delete restrict;
alter table public.membership_transfers add constraint membership_transfers_performed_by_fkey foreign key (performed_by) references public.profiles(id) on delete set null;
alter table public.membership_transfers add constraint membership_transfers_to_congregation_id_fkey foreign key (to_congregation_id) references public.congregations(id) on delete restrict;
alter table public.membership_transfers add constraint membership_transfers_to_district_id_fkey foreign key (to_district_id) references public.districts(id) on delete restrict;
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_area_id_fkey foreign key (area_id) references public.areas(id) on delete restrict;
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_area_membership_id_fkey foreign key (area_membership_id) references public.area_memberships(id) on delete restrict;
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_reviewed_by_fkey foreign key (reviewed_by) references public.profiles(id) on delete set null;
alter table public.membership_transfer_area_reviews add constraint membership_transfer_area_reviews_transfer_id_fkey foreign key (transfer_id) references public.membership_transfers(id) on delete restrict;

-- Índices
create index area_memberships_area_id_idx on public.area_memberships using btree (area_id);
create unique index area_memberships_one_active_coordinator_per_district on public.area_memberships using btree (area_id, district_id) where ((status = 'active'::text) and (lower(trim(both from "position")) = 'coordinator'::text));
create index congregations_district_id_idx on public.congregations using btree (district_id);
create index invitation_notifications_dispatch_idx on public.invitation_notifications using btree (status, next_attempt_at, created_at);
create index invitation_notifications_pending_idx on public.invitation_notifications using btree (next_attempt_at, created_at) where (status = any (array['pending'::text, 'failed'::text]));
create index invitation_requests_invitation_id_idx on public.invitation_requests using btree (invitation_id);
create index invitation_requests_requested_at_idx on public.invitation_requests using btree (requested_at desc);
create index invitation_requests_status_idx on public.invitation_requests using btree (status);
create unique index invitation_requests_unique_email_per_invitation on public.invitation_requests using btree (invitation_id, lower(trim(both from email)));
create index invitations_email_idx on public.invitations using btree (lower(email));
create index membership_transfer_area_reviews_status_idx on public.membership_transfer_area_reviews using btree (status);
create index membership_transfer_area_reviews_transfer_idx on public.membership_transfer_area_reviews using btree (transfer_id);
create index membership_transfers_created_at_idx on public.membership_transfers using btree (created_at desc);
create index membership_transfers_from_district_idx on public.membership_transfers using btree (from_district_id);
create index membership_transfers_membership_idx on public.membership_transfers using btree (membership_id);
create index membership_transfers_to_district_idx on public.membership_transfers using btree (to_district_id);
create index memberships_congregation_id_idx on public.memberships using btree (congregation_id);
create index memberships_user_id_idx on public.memberships using btree (user_id);
create index user_role_assignments_district_id_idx on public.user_role_assignments using btree (district_id);
create unique index user_role_assignments_unique_scope_idx on public.user_role_assignments using btree (user_id, role_id, district_id, congregation_id) nulls not distinct;
create index user_role_assignments_user_id_idx on public.user_role_assignments using btree (user_id);

-- Seguridad por filas activada (las políticas van en 04_politicas_y_permisos_base.sql)
alter table public.districts enable row level security;
alter table public.areas enable row level security;
alter table public.congregations enable row level security;
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.memberships enable row level security;
alter table public.area_memberships enable row level security;
alter table public.user_role_assignments enable row level security;
alter table public.invitations enable row level security;
alter table public.invitation_requests enable row level security;
alter table public.invitation_notifications enable row level security;
alter table public.membership_transfers enable row level security;
alter table public.membership_transfer_area_reviews enable row level security;
