// Ticketmaster event sync.
//
//   node --experimental-strip-types scripts/tm-sync.ts --match     find each venue's Ticketmaster id (first run, and for new venues)
//   node --experimental-strip-types scripts/tm-sync.ts             pull upcoming events for every matched venue
//   ... --only kia-forum,sphere                                    limit to some venues
//   ... --fixtures tests/fixtures/ticketmaster                     read saved responses instead of calling the API (no key needed)
//
// Needs TICKETMASTER_API_KEY in the environment or in .env.local (never commit it).
// Writes src/data/ticketmaster-venues.json (venue ids) and src/data/events-ticketmaster.json (events).
// With SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY set, it also upserts the events into the database.
// The free key allows 5,000 calls a day at 5 a second; this script spaces calls 250 ms apart.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { VENUES } from '../src/data/venues/index.ts';
import { eventsUrl, mapEvents, pickVenue, venueSearchUrl, type TmEvent, type TmVenue } from '../src/lib/ticketmaster.ts';
import type { VenueEvent } from '../src/lib/types.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const IDS_FILE = join(ROOT, 'src/data/ticketmaster-venues.json');
const EVENTS_FILE = join(ROOT, 'src/data/events-ticketmaster.json');

type IdEntry = { tmId: string | null; tmName?: string; how: 'auto' | 'manual' | 'none'; score?: number; note?: string };

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const opt = (name: string) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const only = opt('--only')?.split(',');
const fixtures = opt('--fixtures');
const venues = VENUES.filter((v) => !only || only.includes(v.id));

function loadEnv() {
  const f = join(ROOT, '.env.local');
  if (!existsSync(f)) return;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
let calls = 0;
async function getJson(url: string, fixture: string): Promise<any> {
  if (fixtures) {
    const f = join(fixtures, fixture);
    return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {};
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    await sleep(250); calls++;
    const res = await fetch(url);
    if (res.status === 429) { await sleep(2000 * (attempt + 1)); continue; }
    if (res.status === 401) throw new Error('Ticketmaster rejected the API key (401). Check TICKETMASTER_API_KEY.');
    if (!res.ok) throw new Error(`Ticketmaster ${res.status} for ${url.replace(/apikey=[^&]+/, 'apikey=…')}`);
    return res.json();
  }
  throw new Error('Ticketmaster rate limit: try again later.');
}

const readJson = <T>(f: string, empty: T): T => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : empty);
const writeJson = (f: string, data: unknown) => writeFileSync(f, JSON.stringify(data, null, 2) + '\n');

async function match(key: string) {
  const ids = readJson<Record<string, IdEntry>>(IDS_FILE, {});
  let found = 0, missed: string[] = [];
  for (const v of venues) {
    if (ids[v.id]?.how === 'manual' || (ids[v.id]?.tmId && !flag('--rematch'))) continue;
    const data = await getJson(venueSearchUrl(v, key), `venues-${v.id}.json`);
    const hit = pickVenue(v, (data?._embedded?.venues ?? []) as TmVenue[]);
    if (hit) { ids[v.id] = { tmId: hit.venue.id, tmName: hit.venue.name, how: 'auto', score: Number(hit.score.toFixed(2)) }; found++; }
    else { ids[v.id] = { tmId: null, how: 'none', note: 'No clear match; set tmId by hand (how: "manual") or leave if Ticketmaster does not sell it.' }; missed.push(v.id); }
  }
  writeJson(IDS_FILE, Object.fromEntries(Object.entries(ids).sort()));
  console.log(`Matched ${found}; no match for ${missed.length}${missed.length ? ': ' + missed.join(', ') : ''}. ${calls} API calls.`);
}

async function sync(key: string) {
  const ids = readJson<Record<string, IdEntry>>(IDS_FILE, {});
  const today = new Date().toISOString().slice(0, 10);
  const out = readJson<{ asOf: string | null; events: Record<string, VenueEvent[]> }>(EVENTS_FILE, { asOf: null, events: {} });
  let total = 0, skipped: string[] = [];
  for (const v of venues) {
    const tmId = ids[v.id]?.tmId;
    if (!tmId) { skipped.push(v.id); continue; }
    const data = await getJson(eventsUrl(tmId, key, today), `events-${v.id}.json`);
    const list = mapEvents((data?._embedded?.events ?? []) as TmEvent[], v, today);
    out.events[v.id] = list; total += list.length;
  }
  out.asOf = today;
  out.events = Object.fromEntries(Object.entries(out.events).sort());
  writeJson(EVENTS_FILE, out);
  console.log(`Wrote ${total} events for ${venues.length - skipped.length} venues as of ${today}. ${skipped.length} venues have no Ticketmaster id. ${calls} API calls.`);
  await upsert(out.events, today);
}

async function upsert(events: Record<string, VenueEvent[]>, today: string) {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || fixtures) return;
  const { createClient } = await import('@supabase/supabase-js');
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const rows = Object.entries(events).flatMap(([venueId, list]) => list.map((e) => ({
    id: e.id, venue_id: venueId, event_date: e.date, event_time: e.time, title: e.title, event_type: e.type,
    setup_id: e.setup, confirmed: e.confirmed, ticket_url: e.url ?? null, source: 'ticketmaster', updated_at: new Date().toISOString(),
  })));
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await sb.from('events').upsert(rows.slice(i, i + 500));
    if (error) throw new Error('Supabase upsert failed: ' + error.message);
  }
  // Ticketmaster events that vanished from the feed (cancelled or sold elsewhere) are removed.
  const keep = new Set(rows.map((r) => r.id));
  const { data: old } = await sb.from('events').select('id').eq('source', 'ticketmaster').gte('event_date', today);
  const gone = (old ?? []).map((r: { id: string }) => r.id).filter((id: string) => !keep.has(id));
  if (gone.length) await sb.from('events').delete().in('id', gone);
  console.log(`Database: upserted ${rows.length}, removed ${gone.length}.`);
}

loadEnv();
const key = process.env.TICKETMASTER_API_KEY ?? '';
if (!key && !fixtures) {
  console.error('Set TICKETMASTER_API_KEY in .env.local (or run with --fixtures <dir> to test without a key).');
  process.exit(1);
}
await (flag('--match') ? match(key) : sync(key));
