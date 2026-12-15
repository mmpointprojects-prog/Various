import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 11–28 (rows A–S) is a horseshoe that opens at the stage end; upper 101–122. 20 faces the stage head-on; 15–17, 23–25, 106–108 and 116 are side seats.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const moheganSun: Venue = {
  id: 'mohegan-sun-arena', name: "Mohegan Sun Arena", city: "Uncasville", state: 'CT', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (11–28)", rx0: 46, rx1: 86, rz0: 104, rz1: 144, n: 3.2, rows: 20, y0: 4, rise: 1.4, count: 22, first: 0, centerNum: 19.5, ids: ["11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "Lx1", "Lx2", "Lx3", "Lx4"] },
    upper: { key: 'upper', name: "100 Level", rx0: 102, rx1: 137, rz0: 160, rz1: 195, n: 2.8, rows: 16, y0: 47.6, rise: 2.4, count: 22, first: 101, centerNum: 122.5 },
  },
  setups: {
    end: endSetup(["Lx1", "Lx2", "Lx3", "Lx4", "101", "102", "121", "122"], floor9(14),
      "End stage: the stage sits at the open end of the lower horseshoe (drawn closed) and in front of 121–102. 20 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '20', row: 10 }, { L: 'C', sec: '14', row: 8 }, { L: 'D', sec: '112', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The lower horseshoe is drawn as a full ring with four closed filler sections at the stage end. The upper stage end is inferred from the side sections. Courtside and table seating are not modeled.",
  sources: [
    { label: "RateYourSeats: Mohegan Sun Arena sections", url: 'https://www.rateyourseats.com/mohegan-sun-arena/seating/sections' },
    { label: "RateYourSeats: Section 20 (head-on)", url: 'https://www.rateyourseats.com/mohegan-sun-arena/seating/sections/20' },
  ],
  events: [],
};
