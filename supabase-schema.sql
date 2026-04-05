-- Profiles
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  pain_areas text[] default '{}',
  theme text default 'dark',
  audio_enabled boolean default true,
  preferred_camera text default 'default',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Sessions
create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  routine_id text not null,
  routine_name text not null,
  duration integer not null,
  mobility_score integer default 0,
  results jsonb not null default '[]',
  date timestamptz default now()
);

-- Assessment Results
create table if not exists assessment_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  assessment_id text not null,
  angle_results jsonb not null default '{}',
  all_measured_angles jsonb not null default '{}',
  overall_score integer default 0,
  identified_weaknesses jsonb not null default '[]',
  date timestamptz default now()
);

-- Owned Equipment
create table if not exists owned_equipment (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null unique,
  equipment_ids text[] default '{}'
);

-- Pain Log
create table if not exists pain_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  location text not null,
  type text default 'aching',
  intensity integer default 5,
  triggers text default '',
  notes text default '',
  date timestamptz default now()
);

-- Media
create table if not exists media (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  session_id uuid references sessions(id) on delete set null,
  assessment_result_id uuid references assessment_results(id) on delete set null,
  storage_path text not null,
  media_type text not null,
  metadata jsonb default '{}',
  created_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table sessions enable row level security;
alter table assessment_results enable row level security;
alter table owned_equipment enable row level security;
alter table pain_log enable row level security;
alter table media enable row level security;

-- RLS Policies
create policy "Users CRUD own profiles" on profiles for all using (auth.uid() = user_id);
create policy "Users CRUD own sessions" on sessions for all using (auth.uid() = user_id);
create policy "Users CRUD own assessments" on assessment_results for all using (auth.uid() = user_id);
create policy "Users CRUD own equipment" on owned_equipment for all using (auth.uid() = user_id);
create policy "Users CRUD own pain_log" on pain_log for all using (auth.uid() = user_id);
create policy "Users CRUD own media" on media for all using (auth.uid() = user_id);

-- Storage bucket
insert into storage.buckets (id, name, public) values ('user-media', 'user-media', false) on conflict do nothing;

create policy "Users access own media files" on storage.objects for all using (bucket_id = 'user-media' and (storage.foldername(name))[1] = auth.uid()::text);
