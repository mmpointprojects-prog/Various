import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Formerly Dickies Arena. Lower 101–132 (no 102, 112, 118, 128), upper 201–232. Floor-level Section 15 is concert floor center, so the stage sits at the 130–132 / 230–232 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const ariatArena: Venue = {
  id: 'ariat-arena', name: "Ariat Arena", city: "Fort Worth", state: 'TX', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 28, first: 0, centerNum: 26, ids: ["101", "103", "104", "105", "106", "107", "108", "109", "110", "111", "113", "114", "115", "116", "117", "119", "120", "121", "122", "123", "124", "125", "126", "127", "129", "130", "131", "132"] },
    upper: { key: 'upper', name: "200 Level", rx0: 106, rx1: 137, rz0: 164, rz1: 195, n: 2.8, rows: 14, y0: 50.4, rise: 2.4, count: 32, first: 201, centerNum: 231 },
  },
  setups: {
    end: endSetup(["130", "131", "132", "201", "229", "230", "231", "232"], floor9(14),
      "End stage: the stage sits at the 130–132 end, so 130–132 and 229–232 and 201 are closed. 105–109 and 121–124 are the side seats; 115 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '115', row: 10 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '215', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The stage end is inferred from floor-level Section 15 being concert floor center (estimate). The floor-level risers (14–16, 30–32), loge boxes and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Dickies Arena sections", url: 'https://www.rateyourseats.com/dickies-arena/seating/sections' },
  ],
  events: [],
};
