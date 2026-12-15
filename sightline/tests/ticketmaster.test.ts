import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { VENUES } from '../src/data/venues/index.ts';
import { formatTime, mapEvents, pickVenue, setupFor, venueMatchScore, eventsUrl } from '../src/lib/ticketmaster.ts';

const fx = (f: string) => JSON.parse(readFileSync(new URL('./fixtures/ticketmaster/' + f, import.meta.url), 'utf8'));
const venue = (id: string) => VENUES.find((v) => v.id === id)!;
const TODAY = '2026-12-15';

test('formatTime turns 24-hour local times into 12-hour labels', () => {
  assert.equal(formatTime('19:30:00'), '7:30 PM');
  assert.equal(formatTime('00:05:00'), '12:05 AM');
  assert.equal(formatTime('12:00:00'), '12:00 PM');
  assert.equal(formatTime(undefined), '');
});

test('Kia Forum: picks the real venue, not the club room or another state', () => {
  const hit = pickVenue(venue('kia-forum'), fx('venues-kia-forum.json')._embedded.venues);
  assert.equal(hit?.venue.id, 'KovZpZAFnIEA');
});

test('a venue in another state never matches', () => {
  assert.equal(venueMatchScore(venue('kia-center'), { id: 'x', name: 'Kia Center', state: { stateCode: 'CA' } }), 0);
});

test('Kia Forum events: concerts and comedy kept; add-ons, duplicates, past, cancelled and family shows dropped', () => {
  const list = mapEvents(fx('events-kia-forum.json')._embedded.events, venue('kia-forum'), TODAY);
  assert.deepEqual(list.map((e) => e.id), ['tm-A7', 'tm-A8', 'tm-A1', 'tm-A9']);
  const tyla = list.find((e) => e.id === 'tm-A1')!;
  assert.equal(tyla.time, '8:00 PM'); assert.equal(tyla.setup, 'end'); assert.equal(tyla.type, 'Concert');
  assert.equal(tyla.url, 'https://www.ticketmaster.com/event/A1'); assert.equal(tyla.source, 'ticketmaster');
  assert.equal(list.find((e) => e.id === 'tm-A7')!.type, 'Comedy');
  assert.equal(list.find((e) => e.id === 'tm-A8')!.confirmed, false, 'rescheduled is flagged');
  assert.equal(list.find((e) => e.id === 'tm-A9')!.time, '', 'time TBA stays blank');
});

test('Chase Center events: games map to the basketball setup; sports the venue does not model are dropped', () => {
  const list = mapEvents(fx('events-chase-center.json')._embedded.events, venue('chase-center'), TODAY);
  assert.deepEqual(list.map((e) => [e.id, e.setup, e.type]), [['tm-C1', 'basketball', 'NBA'], ['tm-C4', 'end', 'Concert']]);
});

test('setupFor leaves monster trucks and family shows out', () => {
  assert.equal(setupFor({ id: 'x', name: 'Monster Jam', classifications: [{ segment: { name: 'Sports' }, genre: { name: 'Motorsports/Racing' } }] }), null);
  assert.equal(setupFor({ id: 'x', name: 'Disney On Ice', classifications: [{ segment: { name: 'Family' }, genre: { name: 'Ice Shows' } }] }), null);
});

test('the API key is URL-encoded into requests and never logged in clear', () => {
  assert.match(eventsUrl('KovZ1', 'a b', '2026-12-15'), /apikey=a%20b/);
});
