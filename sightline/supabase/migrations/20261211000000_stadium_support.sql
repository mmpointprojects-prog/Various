-- Stadium support: a middle seating ring, a football setup, open-air venues and larger stage and distance scales.
alter table public.setups drop constraint if exists setups_setup_id_check;
alter table public.setups add constraint setups_setup_id_check check (setup_id in ('end','basketball','hockey','football'));
alter table public.setups drop constraint if exists setups_sport_check;
alter table public.setups add constraint setups_sport_check check (sport in ('basketball','hockey','football'));

alter table public.venues add column if not exists open_air boolean not null default false;
alter table public.venues add column if not exists schedule_as_of date;

alter table public.setups add column if not exists stage_scale numeric not null default 1;
alter table public.setups add column if not exists range_near numeric;
alter table public.setups add column if not exists range_far numeric;
alter table public.setups add column if not exists daylight boolean not null default false;
