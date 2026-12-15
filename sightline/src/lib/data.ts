import { SCHEDULE_AS_OF, VENUES } from '../data/venues/index.ts';
import { getSupabase } from './supabase.ts';
import tmFeed from '../data/events-ticketmaster.json' with { type: 'json' };
import type { Venue, VenueEvent } from './types.ts';

export const listVenues = (): Venue[] => VENUES;
export const getVenue = (id: string): Venue | null => VENUES.find((v) => v.id === id) ?? null;

export interface EventList { events: VenueEvent[]; source: 'database' | 'bundled'; asOf: string }

/**
 * Upcoming events for a venue. Reads the `events` table when Supabase is configured,
 * and falls back to the snapshot bundled with the venue file.
 */
export async function getEvents(venue: Venue, today = new Date()): Promise<EventList> {
  const todayIso = today.toISOString().slice(0, 10);
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from('events')
      .select('id, date:event_date, time:event_time, title, type:event_type, setup:setup_id, confirmed, url:ticket_url, source')
      .eq('venue_id', venue.id)
      .gte('event_date', todayIso)
      .order('event_date');
    if (!error && data) return { events: data as VenueEvent[], source: 'database', asOf: todayIso };
  }
  // Bundled fallback: the last Ticketmaster sync for this venue when there is one, else the hand-made snapshot.
  const feed = tmFeed as { asOf: string | null; events: Record<string, VenueEvent[]> };
  const fromTm = feed.asOf ? feed.events[venue.id] : undefined;
  const list = fromTm ?? venue.events;
  const events = list.filter((e) => e.date >= todayIso).sort((a, b) => a.date.localeCompare(b.date));
  return { events, source: 'bundled', asOf: fromTm ? feed.asOf! : venue.scheduleAsOf ?? SCHEDULE_AS_OF };
}

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
};
