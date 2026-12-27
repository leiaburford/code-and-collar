-- Safe, additive migration: remember players across visits and browsers.
alter table daily_runs add column if not exists player_id text;

create table if not exists player_sessions (
  token_hash text primary key,
  player_id text not null references players(id),
  created_at timestamptz not null default now()
);

create index if not exists player_sessions_player_idx on player_sessions (player_id);
create index if not exists players_display_name_lower_idx on players (lower(display_name));
create index if not exists daily_runs_player_idx on daily_runs (player_id, play_date);
