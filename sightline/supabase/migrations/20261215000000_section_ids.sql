-- Explicit section id lists for rings with irregular numbering (Target Center, Barclays Center, Sphere, Intuit Dome, ...).
-- When set, first_section = 0, section_step = 1, section_count = array length and center_num is the index at the stage end.
alter table public.levels add column if not exists section_ids text[];
