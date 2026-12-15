-- A second middle tier for amphitheaters with four seated tiers (front tier, two mid tiers, back tier or lawn).
alter table public.levels drop constraint if exists levels_level_key_check;
alter table public.levels add constraint levels_level_key_check check (level_key in ('lower','middle','middle2','upper'));
