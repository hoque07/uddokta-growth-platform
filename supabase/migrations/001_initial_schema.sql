-- Uddokta Growth initial schema for Supabase PostgreSQL
create extension if not exists "pgcrypto";
create extension if not exists "citext";

create type public.app_role as enum ('super_admin','admin','content_editor','application_reviewer','mentor','alumni','applicant');
create type public.content_status as enum ('draft','published','archived');
create type public.application_status as enum ('draft','submitted','under_review','shortlisted','interview','accepted','waitlisted','rejected','withdrawn');
create type public.cohort_status as enum ('draft','upcoming','open','closed','in_progress','completed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '', avatar_url text, phone text, locale text not null default 'en' check (locale in ('en','bn')),
  role public.app_role not null default 'applicant', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.programs (
  id uuid primary key default gen_random_uuid(), slug text unique not null, status public.content_status not null default 'draft',
  display_order int not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now(), deleted_at timestamptz
);
create table public.program_translations (
  program_id uuid references public.programs(id) on delete cascade, locale text check(locale in ('en','bn')),
  name text not null, summary text not null default '', body jsonb not null default '{}'::jsonb, seo_title text, seo_description text,
  primary key(program_id,locale)
);
create table public.cohorts (
  id uuid primary key default gen_random_uuid(), program_id uuid not null references public.programs(id) on delete cascade,
  name text not null, slug text unique not null, status public.cohort_status not null default 'draft', capacity int,
  application_opens_at timestamptz, application_closes_at timestamptz, starts_at timestamptz, ends_at timestamptz,
  settings jsonb not null default '{}'::jsonb, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.applications (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
  cohort_id uuid not null references public.cohorts(id), status public.application_status not null default 'draft', current_step int not null default 1,
  submitted_at timestamptz, locked_at timestamptz, reviewer_id uuid references public.profiles(id), reviewer_notes text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(user_id,cohort_id)
);
create table public.application_answers (
  id uuid primary key default gen_random_uuid(), application_id uuid not null references public.applications(id) on delete cascade,
  question_key text not null, answer jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now(), unique(application_id,question_key)
);
create table public.application_documents (
  id uuid primary key default gen_random_uuid(), application_id uuid not null references public.applications(id) on delete cascade,
  owner_id uuid not null references public.profiles(id), storage_path text not null, original_name text not null, mime_type text not null,
  size_bytes bigint not null check(size_bytes between 1 and 10485760), created_at timestamptz not null default now()
);
create table public.application_status_history (
  id bigint generated always as identity primary key, application_id uuid not null references public.applications(id) on delete cascade,
  from_status public.application_status, to_status public.application_status not null, changed_by uuid references public.profiles(id), note text,
  created_at timestamptz not null default now()
);

create table public.mentors (
  id uuid primary key default gen_random_uuid(), slug text unique not null, image_url text, email text, linkedin_url text,
  expertise text[] not null default '{}', status public.content_status not null default 'draft', display_order int default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.mentor_translations (
  mentor_id uuid references public.mentors(id) on delete cascade, locale text check(locale in ('en','bn')),
  name text not null, title text not null, short_bio text, biography text, primary key(mentor_id,locale)
);
create table public.mentor_programs (mentor_id uuid references public.mentors(id) on delete cascade, program_id uuid references public.programs(id) on delete cascade, primary key(mentor_id,program_id));

create table public.partners (
  id uuid primary key default gen_random_uuid(), slug text unique not null, partner_type text, logo_url text, website_url text,
  featured boolean default false, status public.content_status not null default 'draft', display_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.partner_translations (partner_id uuid references public.partners(id) on delete cascade, locale text check(locale in ('en','bn')), name text not null, description text, primary key(partner_id,locale));

create table public.alumni (
  id uuid primary key default gen_random_uuid(), slug text unique not null, cohort_id uuid references public.cohorts(id), company_name text not null,
  logo_url text, founder_photo_url text, sector text, location text, website_url text, status public.content_status default 'draft', created_at timestamptz default now()
);
create table public.alumni_translations (alumni_id uuid references public.alumni(id) on delete cascade, locale text check(locale in ('en','bn')), founder_name text not null, summary text, story text, primary key(alumni_id,locale));

create table public.events (
  id uuid primary key default gen_random_uuid(), slug text unique not null, starts_at timestamptz not null, ends_at timestamptz,
  venue text, registration_url text, cover_url text, capacity int, status public.content_status default 'draft', created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.event_translations (event_id uuid references public.events(id) on delete cascade, locale text check(locale in ('en','bn')), title text not null, summary text, body jsonb default '{}'::jsonb, primary key(event_id,locale));

create table public.blog_categories (id uuid primary key default gen_random_uuid(), slug text unique not null, name_en text not null, name_bn text not null);
create table public.blogs (
  id uuid primary key default gen_random_uuid(), slug text unique not null, author_id uuid references public.profiles(id), category_id uuid references public.blog_categories(id),
  cover_url text, status public.content_status default 'draft', published_at timestamptz, scheduled_at timestamptz, created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.blog_translations (blog_id uuid references public.blogs(id) on delete cascade, locale text check(locale in ('en','bn')), title text not null, excerpt text, body jsonb default '{}'::jsonb, seo_title text, seo_description text, primary key(blog_id,locale));

create table public.faq_categories (id uuid primary key default gen_random_uuid(), slug text unique not null, name_en text not null, name_bn text not null, display_order int default 0);
create table public.faq_items (
  id uuid primary key default gen_random_uuid(), category_id uuid references public.faq_categories(id), question_en text not null, answer_en text not null,
  question_bn text not null, answer_bn text not null, status public.content_status default 'draft', display_order int default 0, created_at timestamptz default now()
);

create table public.master_classes (
  id uuid primary key default gen_random_uuid(), slug text unique not null, cover_url text, category text, status public.content_status default 'draft',
  entitlement jsonb default '{}'::jsonb, display_order int default 0, created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.master_class_translations (master_class_id uuid references public.master_classes(id) on delete cascade, locale text check(locale in ('en','bn')), title text not null, summary text, primary key(master_class_id,locale));
create table public.lessons (id uuid primary key default gen_random_uuid(), master_class_id uuid references public.master_classes(id) on delete cascade, title text not null, video_path text not null, duration_seconds int, display_order int default 0);
create table public.lesson_progress (user_id uuid references public.profiles(id) on delete cascade, lesson_id uuid references public.lessons(id) on delete cascade, progress_seconds int default 0, completed_at timestamptz, updated_at timestamptz default now(), primary key(user_id,lesson_id));

create table public.newsletter_subscribers (id uuid primary key default gen_random_uuid(), email citext unique not null, locale text default 'en', status text default 'active', unsubscribe_token uuid default gen_random_uuid(), created_at timestamptz default now());
create table public.media_assets (id uuid primary key default gen_random_uuid(), uploaded_by uuid references public.profiles(id), storage_path text unique not null, alt_en text, alt_bn text, mime_type text, size_bytes bigint, created_at timestamptz default now());
create table public.site_settings (key text primary key, value jsonb not null default '{}'::jsonb, updated_by uuid references public.profiles(id), updated_at timestamptz default now());
create table public.navigation_items (id uuid primary key default gen_random_uuid(), parent_id uuid references public.navigation_items(id), label_en text not null, label_bn text not null, href text not null, display_order int default 0, published boolean default true);
create table public.testimonials (id uuid primary key default gen_random_uuid(), quote_en text not null, quote_bn text not null, person_name text not null, person_title text, avatar_url text, status public.content_status default 'draft', display_order int default 0);
create table public.notifications (id uuid primary key default gen_random_uuid(), user_id uuid references public.profiles(id) on delete cascade, title text not null, body text not null, href text, read_at timestamptz, created_at timestamptz default now());
create table public.audit_logs (id bigint generated always as identity primary key, actor_id uuid references public.profiles(id), action text not null, entity_type text not null, entity_id text, metadata jsonb default '{}'::jsonb, created_at timestamptz default now());

create index applications_user_idx on public.applications(user_id);
create index applications_cohort_status_idx on public.applications(cohort_id,status);
create index events_start_idx on public.events(starts_at) where status='published';
create index blogs_publish_idx on public.blogs(published_at desc) where status='published';
create index notifications_user_idx on public.notifications(user_id,created_at desc);

alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.application_answers enable row level security;
alter table public.application_documents enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.notifications enable row level security;

create policy "profiles own read" on public.profiles for select using (auth.uid()=id);
create policy "profiles own update" on public.profiles for update using (auth.uid()=id) with check(auth.uid()=id);
create policy "applications own all" on public.applications for all using (auth.uid()=user_id) with check(auth.uid()=user_id);
create policy "answers through own application" on public.application_answers for all using (exists(select 1 from public.applications a where a.id=application_id and a.user_id=auth.uid())) with check (exists(select 1 from public.applications a where a.id=application_id and a.user_id=auth.uid()));
create policy "documents through own application" on public.application_documents for all using (owner_id=auth.uid()) with check(owner_id=auth.uid());
create policy "progress own all" on public.lesson_progress for all using (user_id=auth.uid()) with check(user_id=auth.uid());
create policy "notifications own read" on public.notifications for select using (user_id=auth.uid());

create or replace function public.is_staff() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from public.profiles where id=auth.uid() and role in ('super_admin','admin','content_editor','application_reviewer'));
$$;
create policy "staff read profiles" on public.profiles for select using (public.is_staff());
create policy "staff manage applications" on public.applications for all using (public.is_staff()) with check(public.is_staff());
create policy "staff manage answers" on public.application_answers for all using (public.is_staff()) with check(public.is_staff());

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name','')); return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
