import type { Venue } from '../../lib/types.ts';
import { footballSetup, range, stadiumEndSetup, stadiumFloor } from './shared.ts';

// Raymond James Stadium (Tampa): open-air, three seating levels (100, 200 club, 300). The first stadium in the set,
// so it is also the template for later ones: a middle ring, a football field and a stage in the end zone.
export const raymondJames: Venue = {
  id: 'raymond-james-stadium', name: 'Raymond James Stadium', city: 'Tampa', state: 'FL', ceiling: 160, openAir: true,
  scheduleAsOf: '2026-12-11',
  seatColors: [0x9a2230, 0x80202c, 0x5a5e68],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 125, rx1: 187, rz0: 245, rz1: 307, n: 3.0, rows: 27, y0: 5, rise: 1.4, count: 50, first: 102, centerNum: 123 },
    middle: { key: 'middle', name: '200 Level', rx0: 195, rx1: 255, rz0: 315, rz1: 375, n: 3.0, rows: 30, y0: 52, rise: 1.3, count: 45, first: 201, centerNum: 223 },
    upper: { key: 'upper', name: '300 Level', rx0: 261, rx1: 327, rz0: 381, rz1: 447, n: 2.9, rows: 30, y0: 106, rise: 1.5, count: 46, first: 301, centerNum: 323.5 },
  },
  setups: {
    end: stadiumEndSetup(
      [...range(121, 125, 102, 151), ...range(221, 225, 201, 245), ...range(321, 326, 301, 346)],
      stadiumFloor(),
      'End stage: the stage sits in the end zone in front of sections 120–126, so 121–125, 221–225 and 321–326 are closed. 119–120 and 126–127 are side-stage views. Floor 1–3 is closest; 112 and 134 are the best lower-bowl angles.'),
    football: footballSetup(
      'Football (Buccaneers and bowl games): the field runs north to south. Sections 106–115 are the Buccaneers sideline, with 134–137 behind the visitors; the pirate ship and Buccaneer Cove sit above 145–151 at the far end.'),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 8 }, { L: 'B', sec: '112', row: 14 }, { L: 'C', sec: '134', row: 12 }, { L: 'D', sec: '318', row: 6 }],
    football: [{ L: 'A', sec: '112', row: 6 }, { L: 'B', sec: '137', row: 4 }, { L: 'C', sec: '210', row: 8 }, { L: 'D', sec: '309', row: 10 }],
  },
  modelNotes: 'The 300 Level range (301–346) and its stage-end center are inferred from section reviews; the 100 Level (102–151) and 200 Level (201–245) ranges come from seating guides. Rows are lettered at this stadium (A–Z without I, O and Q, then AA–DD); the model numbers them 1–27 (100 Level) and 1–30. Suites, the Buccaneer Cove pirate ship, the Champions Lounge and the press box are not modeled. The concert floor is split into twelve blocks; the real layout changes by tour. Dirt events (Monster Jam, Supercross) and the Breakaway festival are not listed because no setup models them.',
  sources: [
    { label: 'Raymond James Stadium: events', url: 'https://raymondjamesstadium.com/events' },
    { label: 'RateYourSeats: 100 Level (stage at 120–126)', url: 'https://www.rateyourseats.com/raymond-james-stadium/seating/100-level' },
    { label: 'TicketIQ: seating chart sections', url: 'https://blog.ticketiq.com/blog/raymond-james-stadium-seating-chart-rows-seats-and-club-seats' },
    { label: 'Buccaneers: 2026 schedule', url: 'https://www.buccaneers.com/schedule-release-hub' },
  ],
  events: [
    { id: 'rjs-1211', date: '2026-12-11', time: '', title: 'Chris Brown & Usher: The R&B Tour', type: 'Concert', setup: 'end', confirmed: true },
    { id: 'rjs-1212', date: '2026-12-12', time: '', title: 'Chris Brown & Usher: The R&B Tour', type: 'Concert', setup: 'end', confirmed: true },
    { id: 'rjs-1218', date: '2026-12-18', time: '2:30 PM', title: 'Gasparilla Bowl: Alabama vs. Cincinnati', type: 'NCAA', setup: 'football', confirmed: true },
    { id: 'rjs-1220', date: '2026-12-20', time: '1:00 PM', title: 'Saints vs. Buccaneers', type: 'NFL', setup: 'football', confirmed: true },
    { id: 'rjs-1231', date: '2026-12-31', time: '12:00 PM', title: 'ReliaQuest Bowl: Florida vs. Nebraska', type: 'NCAA', setup: 'football', confirmed: true },
    { id: 'rjs-0103', date: '2027-01-03', time: '', title: 'Rams vs. Buccaneers', type: 'NFL', setup: 'football', confirmed: true },
    { id: 'rjs-0226', date: '2027-02-26', time: '6:00 PM', title: 'Hondo Rodeo Fest: Cody Johnson', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0227', date: '2027-02-27', time: '6:00 PM', title: 'Hondo Rodeo Fest: Nickelback', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0228', date: '2027-02-28', time: '6:00 PM', title: 'Hondo Rodeo Fest: Jason Aldean', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0424', date: '2027-04-24', time: '4:30 PM', title: 'Kenny Chesney: The Original Vibe Room Tour', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0429', date: '2027-04-29', time: '6:30 PM', title: 'Noah Kahan: The Last of the Bugs Tour', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0611', date: '2027-06-11', time: '5:30 PM', title: 'Morgan Wallen: Last Time I Checked Tour', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0612', date: '2027-06-12', time: '5:30 PM', title: 'Morgan Wallen: Last Time I Checked Tour', type: 'Concert', setup: 'end', confirmed: false },
    { id: 'rjs-0709', date: '2027-07-09', time: '7:00 PM', title: 'Forrest Frank: The Jesus Generation World Tour', type: 'Concert', setup: 'end', confirmed: false },
  ],
};
