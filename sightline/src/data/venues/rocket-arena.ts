import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Renamed from Rocket Mortgage FieldHouse (Feb 2025). Lower 101–126 (rows 1–16), upper 201–231. 101 faces the stage head-on.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const rocketArena: Venue = {
  id: 'rocket-arena', name: "Rocket Arena", city: "Cleveland", state: 'OH', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 78, rz0: 104, rz1: 136, n: 3.2, rows: 16, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 113.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 94, rx1: 134, rz0: 152, rz1: 192, n: 2.8, rows: 18, y0: 42.0, rise: 2.4, count: 31, first: 201, centerNum: 216.5 },
  },
  setups: {
    end: endSetup(["112", "113", "114", "115", "215", "216", "217", "218"], floor9(14),
      "End stage: the stage sits at the 112–115 end, so 112–115 and 215–218 are closed. 101 faces the stage head-on."),
    basketball: basketballSetup("Basketball (Cavaliers): every section is open. 101 is behind a basket."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '120', row: 8 }, { L: 'D', sec: '201', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '120', row: 12 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '209', row: 4 }],
  },
  modelNotes: "The upper stage end is aligned by angle (estimate). The M and Club (C) sections only run along part of the bowl and are not modeled, nor are courtside clubs, lounges or suites.",
  sources: [
    { label: "RateYourSeats: Rocket Mortgage FieldHouse sections", url: 'https://www.rateyourseats.com/rocket-mortgage-fieldhouse/seating/sections' },
    { label: "RateYourSeats: Section 101 (head-on)", url: 'https://www.rateyourseats.com/rocket-mortgage-fieldhouse/seating/sections/101' },
  ],
  events: [],
};
