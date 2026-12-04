create extension if not exists pgcrypto;

create or replace function public.nexo_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.nexo_templates (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  category text not null default 'geral',
  source_type text not null default 'image' check (source_type in ('image','pdf','excel')),
  source_path text,
  preview_path text,
  page_width numeric(10,2),
  page_height numeric(10,2),
  page_unit text not null default 'mm' check (page_unit in ('mm','px')),
  is_active boolean not null default true,
  is_system boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.nexo_template_fields (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.nexo_templates(id) on delete cascade,
  field_key text not null,
  label text not null,
  data_type text not null default 'text' check (data_type in ('text','date','image','qrcode')),
  x numeric(10,2) not null default 0,
  y numeric(10,2) not null default 0,
  width numeric(10,2),
  height numeric(10,2),
  font_size numeric(6,2) not null default 10,
  font_family text not null default 'Arial',
  text_align text not null default 'left' check (text_align in ('left','center','right')),
  is_required boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  unique(template_id, field_key)
);

create table if not exists public.nexo_workers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  registration_number text,
  cpf text,
  job_title text,
  company_name text,
  department text,
  admission_date date,
  photo_path text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.nexo_issued_cards (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  template_id uuid not null references public.nexo_templates(id) on delete restrict,
  worker_id uuid references public.nexo_workers(id) on delete set null,
  worker_name text not null,
  card_data jsonb not null default '{}'::jsonb,
  output_path text,
  issued_at timestamptz not null default timezone('utc', now()),
  expires_at date,
  status text not null default 'active' check (status in ('active','expired','revoked'))
);

create table if not exists public.nexo_document_categories (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references auth.users(id) on delete cascade,
  name text not null,
  description text,
  is_system boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.nexo_generated_documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  category_id uuid references public.nexo_document_categories(id) on delete set null,
  worker_id uuid references public.nexo_workers(id) on delete set null,
  title text not null,
  document_type text not null default 'other',
  file_path text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists nexo_templates_owner_idx on public.nexo_templates(owner_id);
create index if not exists nexo_template_fields_template_idx on public.nexo_template_fields(template_id);
create index if not exists nexo_workers_owner_name_idx on public.nexo_workers(owner_id, full_name);
create index if not exists nexo_issued_cards_owner_date_idx on public.nexo_issued_cards(owner_id, issued_at desc);
create index if not exists nexo_generated_documents_owner_date_idx on public.nexo_generated_documents(owner_id, created_at desc);

alter table public.nexo_templates enable row level security;
alter table public.nexo_template_fields enable row level security;
alter table public.nexo_workers enable row level security;
alter table public.nexo_issued_cards enable row level security;
alter table public.nexo_document_categories enable row level security;
alter table public.nexo_generated_documents enable row level security;

create policy "Users manage their own NEXO templates"
on public.nexo_templates for all to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create policy "Users manage fields of their own templates"
on public.nexo_template_fields for all to authenticated
using (exists (select 1 from public.nexo_templates t where t.id = template_id and t.owner_id = (select auth.uid())))
with check (exists (select 1 from public.nexo_templates t where t.id = template_id and t.owner_id = (select auth.uid())));

create policy "Users manage their own NEXO workers"
on public.nexo_workers for all to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create policy "Users manage their own issued cards"
on public.nexo_issued_cards for all to authenticated
using (owner_id = (select auth.uid()))
with check (
  owner_id = (select auth.uid())
  and exists (select 1 from public.nexo_templates t where t.id = template_id and t.owner_id = (select auth.uid()))
);

create policy "Users manage their own or system categories"
on public.nexo_document_categories for all to authenticated
using (is_system = true or owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()) and is_system = false);

create policy "Users manage their own generated documents"
on public.nexo_generated_documents for all to authenticated
using (owner_id = (select auth.uid()))
with check (owner_id = (select auth.uid()));

create trigger nexo_templates_updated_at before update on public.nexo_templates
for each row execute function public.nexo_set_updated_at();
create trigger nexo_workers_updated_at before update on public.nexo_workers
for each row execute function public.nexo_set_updated_at();
