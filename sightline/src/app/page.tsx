import Link from 'next/link';
import { formatDate, getEvents, listVenues } from '@/lib/data.ts';
import type { Venue, VenueEvent } from '@/lib/types.ts';

export const revalidate = 3600;

const STATE_NAMES: Record<string, string> = {
  AZ: 'Arizona', CA: 'California', CO: 'Colorado', DC: 'Washington, D.C.', FL: 'Florida', GA: 'Georgia', LA: 'Louisiana', NC: 'North Carolina',
  NV: 'Nevada', OK: 'Oklahoma', OR: 'Oregon', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', WA: 'Washington',
};

export default async function Home() {
  const venues = listVenues();
  const nextEvents = await Promise.all(venues.map((v) => getEvents(v).then((r) => r.events[0] ?? null)));
  const byState = new Map<string, { venue: Venue; next: VenueEvent | null }[]>();
  venues.forEach((venue, i) => {
    const list = byState.get(venue.state) ?? [];
    list.push({ venue, next: nextEvents[i] });
    byState.set(venue.state, list);
  });
  const states = [...byState.keys()].sort((a, b) => (STATE_NAMES[a] ?? a).localeCompare(STATE_NAMES[b] ?? b));
  return (
    <>
      <section className="hero">
        <h1>See your seat before you buy it</h1>
        <p>Pick a venue, choose up to four seats and compare the view from each one side by side, with distance, angle and a sightline score.</p>
      </section>
      <nav className="state-jump" aria-label="Jump to a state">
        {states.map((st) => <a key={st} href={`#state-${st}`}>{STATE_NAMES[st] ?? st} <span>{byState.get(st)!.length}</span></a>)}
      </nav>
      {states.map((st) => (
        <section key={st} id={`state-${st}`} className="state-group" aria-labelledby={`state-h-${st}`}>
          <h2 id={`state-h-${st}`} className="state-h">{STATE_NAMES[st] ?? st}</h2>
          <div className="venue-grid">
            {byState.get(st)!.sort((a, b) => a.venue.name.localeCompare(b.venue.name)).map(({ venue: v, next: ev }) => (
              <Link key={v.id} href={`/venues/${v.id}`} className="venue-card">
                <h3>{v.name}</h3>
                <p className="city">{v.city}, {v.state}</p>
                <div className="chips">
                  {Object.values(v.setups).map((s) => <span key={s!.id} className="tag">{s!.sport ? s!.label : 'Concerts'}</span>)}
                </div>
                <p className="next">
                  <span>Next event</span>
                  {ev ? `${formatDate(ev.date)} · ${ev.title}` : 'No upcoming events listed'}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
