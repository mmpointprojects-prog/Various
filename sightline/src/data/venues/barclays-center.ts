import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower 1–31, 100 Level (24 numbered sections between 102 and 129, rows 4–9), 200 Level (26 sections between 202 and 230). 128 is behind or beside the stage, so the stage sits at the 31/1 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const barclays: Venue = {
  id: 'barclays-center', name: "Barclays Center", city: "Brooklyn", state: 'NY', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (1–31)", rx0: 46, rx1: 86, rz0: 104, rz1: 144, n: 3.2, rows: 20, y0: 4, rise: 1.4, count: 31, first: 1, centerNum: 0.5 },
    middle: { key: 'middle', name: "100 Level", rx0: 90, rx1: 99, rz0: 148, rz1: 157, n: 3.0, rows: 5, y0: 42.6, rise: 2.0, count: 24, first: 0, centerNum: 23.5, ids: ["102", "104", "105", "106", "107", "108", "109", "110", "111", "112", "114", "115", "117", "118", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129"] },
    upper: { key: 'upper', name: "200 Level", rx0: 105, rx1: 145, rz0: 163, rz1: 203, n: 2.8, rows: 18, y0: 64.6, rise: 2.4, count: 26, first: 0, centerNum: 25.5, ids: ["202", "203", "204", "205", "206", "207", "209", "210", "211", "212", "213", "214", "215", "217", "218", "219", "220", "221", "222", "223", "225", "226", "227", "228", "229", "230"] },
  },
  setups: {
    end: endSetup(["1", "2", "30", "31", "102", "104", "128", "129", "202", "203", "229", "230"], floor9(14),
      "End stage: the stage sits at the 31/1 end, so 30, 31, 1, 2, 127–129, 102, 104, 229, 230, 202 and 203 are closed. Sections 6 and 7 are the side seats nearest the stage."),
    basketball: basketballSetup("Basketball (Nets): every section is open. 8, 24, 108 and 124 are midcourt."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '16', row: 10 }, { L: 'C', sec: '8', row: 8 }, { L: 'D', sec: '217', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '8', row: 12 }, { L: 'C', sec: '16', row: 8 }, { L: 'D', sec: '223', row: 4 }],
  },
  modelNotes: "Section lists come from RateYourSeats and fan photo indexes and may be incomplete; the lower ring is modeled as 1–31 without gaps. Key seats, R rows, suites and the 200 Level stage end (aligned by angle) are estimates or not modeled.",
  sources: [
    { label: "RateYourSeats: Barclays Center sections", url: 'https://www.rateyourseats.com/barclays-center/seating/sections' },
    { label: "RateYourSeats: Section 128 (behind/side stage)", url: 'https://www.rateyourseats.com/barclays-center/seating/sections/128' },
  ],
  events: [],
};
