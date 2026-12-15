-- Ticketmaster event feed (scripts/tm-sync.ts): ticket link and where each event came from.
alter table public.events add column if not exists ticket_url text;
alter table public.events add column if not exists source text;  -- 'ticketmaster', or null for hand-made snapshots
create index if not exists events_source_date_idx on public.events (source, event_date);
