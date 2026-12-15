-- Soccer and baseball setups for MLS stadiums and MLB ballparks.
alter table public.setups drop constraint if exists setups_setup_id_check;
alter table public.setups add constraint setups_setup_id_check check (setup_id in ('end','basketball','hockey','football','soccer','baseball'));
alter table public.setups drop constraint if exists setups_sport_check;
alter table public.setups add constraint setups_sport_check check (sport in ('basketball','hockey','football','soccer','baseball'));
