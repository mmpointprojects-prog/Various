import type { Venue } from '../../lib/types.ts';
import { endSetup, floor7, hockeySetup } from './shared.ts';

// Lower 201–226, Club 301–326, Terrace 401–444. Ducks shoot twice toward 421–424; 424–425 are behind or beside the stage; 401 and 443–444 face it head-on.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const honda: Venue = {
  id: 'honda-center', name: "Honda Center", city: "Anaheim", state: 'CA', ceiling: 140,
  seatColors: [0xb9975b, 0x9e8150, 0x111111],
  levels: {
    lower: { key: 'lower', name: '200 Level (Plaza)', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 26, first: 201, centerNum: 213.5 },
    middle: { key: 'middle', name: '300 Level (Club)', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 6, y0: 38, rise: 2, count: 26, first: 301, centerNum: 313.5 },
    upper: { key: 'upper', name: '400 Level (Terrace)', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 21, y0: 64, rise: 2.4, count: 44, first: 401, centerNum: 422.5 },
  },
  setups: {
    end: endSetup(["212", "213", "214", "215", "312", "313", "314", "315", "421", "422", "423", "424"], floor7(),
      "End stage: the stage sits at the 421–424 end, so 421–424 and the lower and Club sections below them are closed. 412–413 are closer than they look; 401 and 443–444 face the stage head-on."),
    hockey: hockeySetup("Hockey (Ducks): the rink fills the floor. The Ducks shoot twice toward 421–424."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '201', row: 10 }, { L: 'C', sec: '218', row: 8 }, { L: 'D', sec: '401', row: 4 }],
    hockey: [{ L: 'A', sec: '220', row: 3 }, { L: 'B', sec: '320', row: 2 }, { L: 'C', sec: '201', row: 8 }, { L: 'D', sec: '411', row: 4 }],
  },
  modelNotes: "The stage end on the 200 and 300 Levels (around 213 and 313) is inferred from the 400 Level. Terrace rows run A–U (21). Suites and the Splitero Club are not modeled.",
  sources: [
    { label: "RateYourSeats: Honda Center sections", url: 'https://www.rateyourseats.com/honda-center/seating/sections' },
    { label: "RateYourSeats: Section 424 (behind/side stage)", url: 'https://www.rateyourseats.com/sections/honda-center-nhl/424' },
    { label: "RateYourSeats: Section 429 (Terrace Level)", url: 'https://www.rateyourseats.com/honda-center/seating/sections/429' },
  ],
  events: [
    { id: 'hc-1125', date: '2026-11-25', time: '7:00 PM', title: "Ducks vs. Sharks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'hc-1127', date: '2026-11-27', time: '1:00 PM', title: "Ducks vs. Kings", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'hc-1128', date: '2026-11-28', time: '8:00 PM', title: "Los Gemelos De Sinaloa", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'hc-1201', date: '2026-12-01', time: '7:00 PM', title: "Ducks vs. Wild", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'hc-1202', date: '2026-12-02', time: '7:30 PM', title: "Jonas Brothers", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'hc-1204', date: '2026-12-04', time: '7:00 PM', title: "Ducks vs. Kraken", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'hc-1206', date: '2026-12-06', time: '5:00 PM', title: "Ducks vs. Jets", type: 'NHL', setup: 'hockey', confirmed: false },
  ],
};
