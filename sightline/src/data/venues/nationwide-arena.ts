import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–122, upper 201–228 (up to 18 lettered rows). 210 faces the stage head-on, so the stage sits at the 222–226 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const nationwide: Venue = {
  id: 'nationwide-arena', name: "Nationwide Arena", city: "Columbus", state: 'OH', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 119 },
    upper: { key: 'upper', name: "200 Level", rx0: 110, rx1: 150, rz0: 168, rz1: 208, n: 2.8, rows: 18, y0: 53.2, rise: 2.4, count: 28, first: 201, centerNum: 224 },
  },
  setups: {
    end: endSetup(["118", "119", "120", "223", "224", "225"], floor9(14),
      "End stage: the stage sits at the 222–226 end, so 222–226 and the lower sections below them are closed. 210 faces the stage head-on."),
    hockey: hockeySetup("Hockey (Blue Jackets): the rink fills the floor. 203 sits between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '108', row: 10 }, { L: 'C', sec: '102', row: 8 }, { L: 'D', sec: '210', row: 4 }],
    hockey: [{ L: 'A', sec: '103', row: 3 }, { L: 'B', sec: '103', row: 12 }, { L: 'C', sec: '108', row: 8 }, { L: 'D', sec: '217', row: 4 }],
  },
  modelNotes: "The lower stage end is aligned by angle (estimate). Club Level (north and east sides only), the 301–309 press-level sections and suites are not modeled. Lower rows are an estimate.",
  sources: [
    { label: "RateYourSeats: Nationwide Arena sections", url: 'https://www.rateyourseats.com/nationwide-arena/seating/sections' },
    { label: "RateYourSeats: Section 210 (head-on)", url: 'https://www.rateyourseats.com/nationwide-arena/seating/sections/210' },
  ],
  events: [],
};
