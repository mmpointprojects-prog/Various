import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower sections 1–20 (Center Ice Club 5, 6, 15, 16), upper 201–227. 201 is behind or beside the stage; 213 faces it head-on.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const tmobile: Venue = {
  id: 't-mobile-arena', name: "T-Mobile Arena", city: "Las Vegas", state: 'NV', ceiling: 140,
  seatColors: [0x333f48, 0x2a343c, 0xb4975a],
  levels: {
    lower: { key: 'lower', name: 'Main Concourse (1–20)', rx0: 46, rx1: 100, rz0: 104, rz1: 158, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 20, first: 1, centerNum: 0.5 },
    upper: { key: 'upper', name: 'Upper Concourse (200 Level)', rx0: 116, rx1: 156, rz0: 174, rz1: 214, n: 2.8, rows: 18, y0: 56, rise: 2.4, count: 27, first: 201, centerNum: 200.5 },
  },
  setups: {
    end: endSetup(["20", "1", "227", "201"], floor9(14),
      "End stage: the stage sits at the 20/1 end, so 20, 1, 227 and 201 are closed. 5 and 16 are the safest side seats; 213 faces the stage head-on."),
    hockey: hockeySetup("Hockey (Golden Knights): the rink fills the floor. 5, 6, 15 and 16 are the Center Ice Club sections; rows GS1–GS2 are glass seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '11', row: 10 }, { L: 'C', sec: '4', row: 8 }, { L: 'D', sec: '214', row: 4 }],
    hockey: [{ L: 'A', sec: '5', row: 3 }, { L: 'B', sec: '5', row: 12 }, { L: 'C', sec: '11', row: 8 }, { L: 'D', sec: '221', row: 4 }],
  },
  modelNotes: "The 100 Level mezzanine (101–120), suites, loge boxes and Flight Deck are not modeled. Lower rows (27–30 per section) are modeled as 28; the 200 Level runs rows A–R. Concert floor layout is approximate.",
  sources: [
    { label: "RateYourSeats: T-Mobile Arena sections", url: 'https://www.rateyourseats.com/t-mobile-arena/seating/sections' },
    { label: "RateYourSeats: Section 201 (behind/side stage)", url: 'https://rateyourseats.com/t-mobile-arena/seating/sections/201' },
    { label: "RateYourSeats: Section 5 (Center Ice Club)", url: 'https://www.rateyourseats.com/t-mobile-arena/seating/sections/5' },
  ],
  events: [
    { id: 'tma-1128', date: '2026-11-28', time: '1:00 PM', title: "Golden Knights vs. Canadiens", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'tma-1203', date: '2026-12-03', time: '7:00 PM', title: "Golden Knights vs. Mammoth", type: 'NHL', setup: 'hockey', confirmed: false },
  ],
};
