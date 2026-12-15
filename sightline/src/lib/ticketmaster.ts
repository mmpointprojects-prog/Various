// Ticketmaster Discovery API v2: turn its events and venues into Sightline's shapes.
// Pure functions only (no network), so they are tested with fixtures. scripts/tm-sync.ts does the fetching.
import type { SetupId, Venue, VenueEvent } from './types.ts';

export const TM_BASE = 'https://app.ticketmaster.com/discovery/v2';

// ---- the parts of the Discovery API response we read ----
interface TmClass { name?: string }
export interface TmEvent {
  id: string;
  name: string;
  url?: string;
  dates?: {
    start?: { localDate?: string; localTime?: string; dateTBA?: boolean; timeTBA?: boolean; noSpecificTime?: boolean };
    status?: { code?: string };
  };
  classifications?: { primary?: boolean; segment?: TmClass; genre?: TmClass; subGenre?: TmClass; type?: TmClass; subType?: TmClass }[];
  _embedded?: { venues?: { id: string }[] };
}
export interface TmVenue {
  id: string;
  name: string;
  city?: { name?: string };
  state?: { stateCode?: string; name?: string };
  aliases?: string[];
}

// ---- events ----

/** Ticket add-ons Ticketmaster lists as their own "events". */
const ADD_ON = /\b(parking|suites?|premium seating|hospitality|vip packages?|upgrades?|add-?ons?|club access|tailgate|lot [a-z0-9]+|garage|gift card|season tickets?|flex plan|ticket packages?)\b/i;

const SPORT_SETUP: Record<string, SetupId> = {
  basketball: 'basketball', hockey: 'hockey', football: 'football', soccer: 'soccer', baseball: 'baseball',
};
const LEAGUES = new Set(['NBA', 'WNBA', 'NHL', 'AHL', 'ECHL', 'NFL', 'MLB', 'MLS', 'NWSL', 'NCAA Basketball', 'NCAA Football', 'XFL', 'UFL']);

/** "19:30:00" → "7:30 PM". Blank when Ticketmaster has no set time. */
export function formatTime(local?: string): string {
  const m = /^(\d{2}):(\d{2})/.exec(local ?? '');
  if (!m) return '';
  const h = Number(m[1]), min = m[2], ampm = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${min} ${ampm}`;
}

/** The setup an event needs, or null when no setup models it (monster trucks, rodeo, ice shows, wrestling…). */
export function setupFor(e: TmEvent): { setup: SetupId; type: string } | null {
  const c = e.classifications?.find((x) => x.primary) ?? e.classifications?.[0];
  const segment = (c?.segment?.name ?? '').toLowerCase();
  const genre = (c?.genre?.name ?? '').toLowerCase();
  const sub = c?.subGenre?.name ?? '';
  if (segment === 'music') return { setup: 'end', type: 'Concert' };
  if (segment === 'arts & theatre') {
    if (genre === 'comedy') return { setup: 'end', type: 'Comedy' };
    if (/theatre|music|spectacular|variety|dance|magic/.test(genre)) return { setup: 'end', type: 'Show' };
    return null;
  }
  if (segment === 'sports') {
    const setup = SPORT_SETUP[genre];
    if (!setup) return null;
    return { setup, type: LEAGUES.has(sub) ? sub : c!.genre!.name! };
  }
  return null; // Family, Film, Miscellaneous, Undefined
}

/**
 * One Ticketmaster event → one Sightline event, or null when it should be left out:
 * add-ons (parking, suites), cancelled or past events, events with no date,
 * or events whose setup this venue does not model.
 */
export function mapEvent(e: TmEvent, venue: Venue, todayIso: string): VenueEvent | null {
  const start = e.dates?.start, status = e.dates?.status?.code ?? '';
  if (!start?.localDate || start.dateTBA || status === 'cancelled') return null;
  if (start.localDate < todayIso || ADD_ON.test(e.name)) return null;
  const s = setupFor(e);
  if (!s || !venue.setups[s.setup]) return null;
  return {
    id: `tm-${e.id}`,
    date: start.localDate,
    time: start.timeTBA || start.noSpecificTime ? '' : formatTime(start.localTime),
    title: e.name.trim(),
    type: s.type,
    setup: s.setup,
    confirmed: status !== 'postponed' && status !== 'rescheduled',
    ...(e.url ? { url: e.url } : {}),
    source: 'ticketmaster',
  };
}

/** Map, drop duplicates (same date and title, e.g. a second listing for the same show) and sort by date. */
export function mapEvents(list: TmEvent[], venue: Venue, todayIso: string): VenueEvent[] {
  const seen = new Set<string>(), out: VenueEvent[] = [];
  for (const e of list) {
    const m = mapEvent(e, venue, todayIso);
    if (!m) continue;
    const key = m.date + '|' + m.title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key); out.push(m);
  }
  return out.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
}

// ---- venues ----

const STOP = new Set(['the', 'at', 'of', 'and', 'arena', 'center', 'centre', 'stadium', 'field', 'park', 'amphitheatre', 'amphitheater', 'theatre', 'theater', 'pavilion']);
const words = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));

/** 0–1: how well a Ticketmaster venue matches one of ours. Needs the same state; same city helps. */
export function venueMatchScore(ours: Venue, tm: TmVenue): number {
  if ((tm.state?.stateCode ?? '').toUpperCase() !== ours.state.toUpperCase()) return 0;
  const a = new Set(words(ours.name));
  let best = 0;
  for (const name of [tm.name, ...(tm.aliases ?? [])]) {
    const b = new Set(words(name));
    if (!a.size || !b.size) continue;
    const inter = [...a].filter((w) => b.has(w)).length;
    best = Math.max(best, inter / Math.min(a.size, b.size) * (inter / Math.max(a.size, b.size)) ** 0.25);
  }
  const city = (tm.city?.name ?? '').toLowerCase() === ours.city.toLowerCase() ? 0.15 : 0;
  return Math.min(1, best * 0.85 + city);
}

/** The best Ticketmaster venue for ours, when it is a clear match (score ≥ 0.6). */
export function pickVenue(ours: Venue, candidates: TmVenue[]): { venue: TmVenue; score: number } | null {
  let best: { venue: TmVenue; score: number } | null = null;
  for (const c of candidates) {
    const score = venueMatchScore(ours, c);
    if (!best || score > best.score) best = { venue: c, score };
  }
  return best && best.score >= 0.6 ? best : null;
}

/** Search terms for the venue lookup: the name without punctuation, plus the state. */
export const venueSearchUrl = (v: Venue, apiKey: string) =>
  `${TM_BASE}/venues.json?keyword=${encodeURIComponent(v.name.replace(/[^\w\s&'-]/g, ' '))}&stateCode=${v.state}&countryCode=US&size=20&apikey=${encodeURIComponent(apiKey)}`;

/** Upcoming events at one Ticketmaster venue (≤ 200, the API's page size cap). */
export const eventsUrl = (tmVenueId: string, apiKey: string, fromIso: string) =>
  `${TM_BASE}/events.json?venueId=${encodeURIComponent(tmVenueId)}&startDateTime=${fromIso}T00:00:00Z&sort=date,asc&size=200&apikey=${encodeURIComponent(apiKey)}`;
