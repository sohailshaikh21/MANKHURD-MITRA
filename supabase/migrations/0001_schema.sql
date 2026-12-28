-- 0001_schema.sql (Supabase / Postgres) — blueprint Chapter 11
create extension if not exists pgcrypto;

create type user_role as enum ('customer','worker','admin');
create type worker_status as enum ('draft','pending','approved','rejected','blocked','recheck');
create type contact_channel as enum ('call','whatsapp');
create type report_status as enum ('open','resolved');
create type admin_role as enum ('super_admin','admin');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role user_role not null default 'customer',
  name text, phone text unique not null,
  language text not null default 'en' check (language in ('en','hi')),
  default_locality_id uuid, created_at timestamptz default now(), deleted_at timestamptz
);
create table localities (id uuid primary key default gen_random_uuid(), slug text unique, name_en text not null, name_hi text not null, sort_order int default 0, is_active boolean default true);
create table categories (id uuid primary key default gen_random_uuid(), slug text unique, name_en text not null, name_hi text not null, icon text, sort_order int default 0, is_active boolean default true);
create table subskills (id uuid primary key default gen_random_uuid(), category_id uuid references categories, name_en text, name_hi text, is_active boolean default true);

create table worker_profiles (
  user_id uuid primary key references profiles on delete cascade,
  photo_path text, age int check (age >= 18),
  main_category_id uuid references categories, other_skill_text text,
  experience_years int default 2 check (experience_years between 0 and 40),
  about text check (char_length(about) <= 200),
  spoken_languages text[] default '{}',
  home_locality_id uuid references localities,
  available_days text[] default '{}', time_slots text[] default '{}',
  available_now boolean default false,
  status worker_status not null default 'draft',
  field_verified boolean default false,
  rating_avg numeric(2,1) default 0, rating_count int default 0,
  pending_name text, pending_photo_path text, pending_category_id uuid,
  submitted_at timestamptz, approved_at timestamptz, last_active_at timestamptz,
  consent_docs_at timestamptz, consent_phone_at timestamptz
);
create table worker_extra_skills (worker_id uuid references worker_profiles, category_id uuid references categories, primary key (worker_id, category_id));
create table worker_localities (worker_id uuid references worker_profiles, locality_id uuid references localities, primary key (worker_id, locality_id));
create table worker_documents (
  id uuid primary key default gen_random_uuid(), worker_id uuid references worker_profiles,
  id_type text check (id_type in ('aadhaar_masked','voter','pan','licence')),
  file_path text not null,
  uploaded_at timestamptz default now()
);
create table review_checklists (worker_id uuid primary key references worker_profiles, face_match boolean, name_match boolean, phone_ok boolean, skill_ok boolean, id_readable boolean, notes text, checked_by uuid, checked_at timestamptz);
create table contact_events (id uuid primary key default gen_random_uuid(), customer_id uuid references profiles, worker_id uuid references worker_profiles, channel contact_channel, created_at timestamptz default now());
create table reviews (
  id uuid primary key default gen_random_uuid(), customer_id uuid references profiles, worker_id uuid references worker_profiles,
  stars int not null check (stars between 1 and 5), tags text[] default '{}', comment text check (char_length(comment) <= 300),
  is_hidden boolean default false, created_at timestamptz default now()
);
create table reports (id uuid primary key default gen_random_uuid(), reporter_id uuid references profiles, target_type text check (target_type in ('worker','review')), target_id uuid, reason text, note text, status report_status default 'open', resolved_note text, created_at timestamptz default now());
create table admin_users (user_id uuid primary key references profiles, role admin_role not null default 'admin', phone text unique not null, added_by uuid, created_at timestamptz default now());
create table admin_actions (id bigserial primary key, admin_id uuid references profiles, worker_id uuid, action text not null, reason text, note text, created_at timestamptz default now());
create table message_templates (key text primary key, text_en text not null, text_hi text not null);
create table app_settings (key text primary key, value text);
create table notifications (id bigserial primary key, user_id uuid, kind text, channel text, text text, status text default 'queued', created_at timestamptz default now());
create table search_log (id bigserial primary key, user_id uuid, q text, created_at timestamptz default now());

create index on worker_profiles (status, home_locality_id, main_category_id);
create index on contact_events (customer_id, created_at);
create index on reviews (worker_id, created_at);