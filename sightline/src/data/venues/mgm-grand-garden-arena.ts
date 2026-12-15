import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 1–30 (rows A–X), middle 107–127, upper 206–228. Section 17 faces the stage head-on; 7–11 and 23–27 are side seats.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const mgmGrandGarden: Venue = {
  id: 'mgm-grand-garden-arena', name: "MGM Grand Garden Arena", city: "Las Vegas", state: 'NV', ceiling: 150,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (1–30)", rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 30, first: 0, centerNum: 0.5, ids: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"] },
    middle: { key: 'middle', name: "100 Level", rx0: 98, rx1: 116, rz0: 156, rz1: 174, n: 3.0, rows: 10, y0: 48.2, rise: 2.0, count: 21, first: 107, centerNum: 106.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 122, rx1: 157, rz0: 180, rz1: 215, n: 2.8, rows: 16, y0: 80.2, rise: 2.4, count: 23, first: 206, centerNum: 205.5 },
  },
  setups: {
    end: endSetup(["1", "2", "3", "30", "107", "127", "206", "207", "227", "228"], floor9(14),
      "End stage: the stage sits at the 30/1 end, so 29, 30, 1, 2, 126, 127, 107, 108, 227, 228, 206 and 207 are closed. 17 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '17', row: 10 }, { L: 'C', sec: '9', row: 8 }, { L: 'D', sec: '217', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Inside the MGM Grand. Some lower and middle numbers are missing from public lists and the rings are modeled without gaps; middle and upper stage ends are aligned by angle (estimate). Ringside is not modeled.",
  sources: [
    { label: "RateYourSeats: MGM Grand Garden Arena sections", url: 'https://www.rateyourseats.com/mgm-grand-garden-arena/seating/sections' },
    { label: "RateYourSeats: Section 17 (head-on)", url: 'https://www.rateyourseats.com/mgm-grand-garden-arena/seating/sections/17' },
  ],
  events: [],
};
