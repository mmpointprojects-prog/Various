import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 101–126 / 200 Level 201–225
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const simmonsBankArena: Venue = {
  id: "simmons-bank-arena", name: "Simmons Bank Arena", city: "North Little Rock", state: "AR", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 26, first: 0, centerNum: 25.5, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126"] },
    upper: { key: "upper", name: "200 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 25, first: 0, centerNum: 24.5, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225"] },
  },
  setups: {
    end: endSetup(["101", "102", "125", "126", "201", "202", "224", "225"], floor9(14),
      "End stage: the stage is placed at the 126/101 end (estimated)."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "113", row: 10}, {L: "C", sec: "107", row: 8}, {L: "D", sec: "213", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The guide gives no stage position, so the stage end is estimated.",
  sources: [
    { label: "RateYourSeats: Simmons Bank Arena sections", url: "https://www.rateyourseats.com/simmons-bank-arena/seating/sections" },
  ],
  events: [],
};
