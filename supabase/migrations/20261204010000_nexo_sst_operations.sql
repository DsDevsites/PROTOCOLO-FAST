create table if not exists public.nexo_sst_inspections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  area text not null,
  inspection_date date not null default current_date,
  inspector_name text,
  status text not null default 'open' check (status in ('open','in_progress','closed')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.nexo_sst_findings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  inspection_id uuid references public.nexo_sst_inspections(id) on delete set null,
  title text not null,
  area text not null,
  risk_level text not null default 'medium' check (risk_level in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','in_progress','closed')),
  evidence_path text,
  created_at timestamptz not null default now(),
  closed_at timestamptz
);
create table if not exists public.nexo_sst_actions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  finding_id uuid references public.nexo_sst_findings(id) on delete set null,
  title text not null,
  responsible_name text,
  due_date date,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','in_progress','done','overdue')),
  completion_notes text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);
create table if not exists public.nexo_sst_trainings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  worker_id uuid references public.nexo_workers(id) on delete set null,
  worker_name text not null,
  training_name text not null,
  nr_reference text,
  completed_on date,
  expires_on date,
  certificate_path text,
  status text not null default 'valid' check (status in ('valid','expiring','expired','pending')),
  created_at timestamptz not null default now()
);
create table if not exists public.nexo_sst_incidents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  incident_type text not null check (incident_type in ('accident','near_miss','unsafe_condition','unsafe_act')),
  occurred_at timestamptz not null,
  area text not null,
  description text not null,
  immediate_action text,
  investigation_status text not null default 'open' check (investigation_status in ('open','investigating','closed')),
  cat_required boolean,
  cat_reference text,
  created_at timestamptz not null default now()
);
create table if not exists public.nexo_sst_permits (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  permit_type text not null check (permit_type in ('height','confined_space','hot_work','electrical','energy_isolation','other')),
  permit_number text,
  area text not null,
  activity_description text not null,
  valid_from timestamptz not null,
  valid_until timestamptz not null,
  status text not null default 'draft' check (status in ('draft','active','suspended','closed','cancelled')),
  responsible_name text,
  document_path text,
  created_at timestamptz not null default now()
);
do $$
declare t text;
begin
  foreach t in array array['nexo_sst_inspections','nexo_sst_findings','nexo_sst_actions','nexo_sst_trainings','nexo_sst_incidents','nexo_sst_permits']
  loop
    execute format('alter table public.%I enable row level security',t);
    execute format('create policy %I on public.%I for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid())',t || '_owner_all',t);
  end loop;
end $$;
