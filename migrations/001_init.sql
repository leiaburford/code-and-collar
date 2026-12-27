create table if not exists players (
  id text primary key,
  token_hash text not null unique,
  display_name text,
  school text,
  xp integer not null default 0,
  streak integer not null default 0,
  last_completed_date text,
  is_sample boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists daily_runs (
  id text primary key,
  player_id text not null references players(id),
  play_date text not null,
  status text not null,
  current_index integer not null default 0,
  score integer not null default 0,
  correct_count integer not null default 0,
  run_streak integer not null default 0,
  best_run_streak integer not null default 0,
  question_ids text not null,
  choice_orders text not null,
  answers text not null default '[]',
  question_started_at timestamptz,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (player_id, play_date)
);

create index if not exists daily_runs_date_score_idx on daily_runs (play_date, status, score desc);

create table if not exists sponsors (
  id text primary key,
  firm_name text not null,
  tagline text not null,
  cta_label text not null,
  emblem text not null,
  is_sample boolean not null default true,
  sort_order integer not null default 0,
  active boolean not null default true
);

create table if not exists sponsor_leads (
  id text primary key,
  firm_name text not null,
  contact_email text not null,
  phone text,
  message text,
  created_at timestamptz not null default now()
);

create table if not exists rate_limits (
  key text primary key,
  count integer not null,
  window_start timestamptz not null
);

insert into sponsors (id, firm_name, tagline, cta_label, emblem, is_sample, sort_order, active)
values
  ('sample-your-firm', 'Your Firm Here', 'Reach Louisiana law students daily with a Code & Collar banner.', 'Sponsor a Banner', 'YF', true, 1, true),
  ('sample-bayou', 'Sample Sponsor: Bayou & Associates LLP', 'Summer associate recruiting for Louisiana civil-law practices.', 'Sample placement', 'BA', true, 2, true),
  ('sample-crescent', 'Sample Sponsor: Crescent City Counsel', 'Civil litigation, successions, and Civil Code counsel.', 'Sample placement', 'CC', true, 3, true)
on conflict (id) do nothing;

insert into players (id, token_hash, display_name, school, xp, streak, last_completed_date, is_sample)
values
  ('sample-marie', 'sample-marie', 'Marie Boudreaux', 'LSU Law', 4280, 6, null, true),
  ('sample-andre', 'sample-andre', 'Andre Thibodeaux', 'Tulane Law', 3160, 4, null, true),
  ('sample-camille', 'sample-camille', 'Camille Richard', 'Loyola Law', 2740, 5, null, true),
  ('sample-jacques', 'sample-jacques', 'Jacques Landry', 'Southern Law', 1880, 3, null, true),
  ('sample-elise', 'sample-elise', 'Elise Fontenot', 'LSU Law', 1120, 2, null, true),
  ('sample-paul', 'sample-paul', 'Paul Hebert', 'LA Bar / Alumni', 5620, 8, null, true),
  ('sample-sofia', 'sample-sofia', 'Sofia Guidry', 'Tulane Law', 1540, 2, null, true),
  ('sample-henri', 'sample-henri', 'Henri Broussard', 'Loyola Law', 890, 1, null, true)
on conflict (id) do nothing;
