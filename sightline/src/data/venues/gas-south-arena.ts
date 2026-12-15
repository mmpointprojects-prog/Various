import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 100–122, upper 200–208 and 216–223 (no 209–215). 103–107 and 116–119 are concert side sections, so the stage sits at the 111 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const gasSouth: Venue = {
  id: 'gas-south-arena', name: "Gas South Arena", city: "Duluth", state: 'GA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Level 100", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 23, first: 100, centerNum: 111 },
    upper: { key: 'upper', name: "Level 200", rx0: 106, rx1: 132, rz0: 164, rz1: 190, n: 2.8, rows: 12, y0: 50.4, rise: 2.4, count: 24, first: 200, centerNum: 212 },
  },
  setups: {
    end: endSetup(["110", "111", "112", "209", "210", "211", "212", "213", "214", "215"], floor9(14),
      "End stage: the stage sits at the 110–112 end, so 110–112 are closed; the upper level has no seats behind the stage (209–215). 103–107 and 116–119 are side seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '100', row: 10 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '200', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The upper level does not wrap the stage end; 209–215 are drawn closed. Level 300 (309–315) and suites are not modeled. The stage end is inferred from the side sections and the upper gap.",
  sources: [
    { label: "RateYourSeats: Gas South Arena sections", url: 'https://www.rateyourseats.com/gas-south-arena/seating/sections' },
  ],
  events: [],
};
