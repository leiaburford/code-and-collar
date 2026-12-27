-- Safe, additive migration: keep every existing player and run.
alter table players add column if not exists school text;

-- Rename older badge labels to the current school list.
update players set school = 'Loyola New Orleans' where school = 'Loyola Law';
update players set school = 'Other / Alumni' where school in ('LA Bar / Alumni', 'Other');

create index if not exists players_school_idx on players (school);
