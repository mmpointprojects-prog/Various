import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–126 (rows 1–26), Mezzanine 1–34 (up to 5 rows), upper 201–232. 115 faces the stage head-on, so the stage sits at the 101–104 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const littleCaesars: Venue = {
  id: 'little-caesars-arena', name: "Little Caesars Arena", city: "Detroit", state: 'MI', ceiling: 150,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 102.5 },
    middle: { key: 'middle', name: "Mezzanine (1–34)", rx0: 102, rx1: 111, rz0: 160, rz1: 169, n: 3.0, rows: 5, y0: 51.0, rise: 2.0, count: 34, first: 1, centerNum: 2.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 117, rx1: 157, rz0: 175, rz1: 215, n: 2.8, rows: 18, y0: 73.0, rise: 2.4, count: 32, first: 201, centerNum: 203.5 },
  },
  setups: {
    end: endSetup(["101", "102", "103", "104", "1", "2", "3", "4", "202", "203", "204", "205"], floor9(14),
      "End stage: the stage sits at the 101–104 end, so 101–104, Mezzanine 1–4 and 202–205 are closed. 115 faces the stage head-on."),
    basketball: basketballSetup("Basketball (Pistons): every section is open. 109, 122 and Mezzanine 11 and 28 are midcourt."),
    hockey: hockeySetup("Hockey (Red Wings): the rink fills the floor. 211–212 and 226–227 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '116', row: 10 }, { L: 'C', sec: '109', row: 8 }, { L: 'D', sec: '220', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '109', row: 12 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '228', row: 4 }],
    hockey: [{ L: 'A', sec: '109', row: 3 }, { L: 'B', sec: '109', row: 12 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '228', row: 4 }],
  },
  modelNotes: "Mezzanine and upper stage ends are aligned by angle (estimate). Gondolas, the North End Club, courtside and suites are not modeled. Upper rows are an estimate.",
  sources: [
    { label: "RateYourSeats: Little Caesars Arena sections", url: 'https://www.rateyourseats.com/little-caesars-arena/seating/sections' },
    { label: "RateYourSeats: Section 115 (head-on)", url: 'https://www.rateyourseats.com/little-caesars-arena/seating/sections/115' },
  ],
  events: [],
};
