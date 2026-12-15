import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 101–122 / 200 Level 201–219
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const toyotaArena: Venue = {
  id: "toyota-arena", name: "Toyota Arena", city: "Ontario", state: "CA", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 22, first: 0, centerNum: 9, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122"] },
    upper: { key: "upper", name: "200 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 19, first: 0, centerNum: 7.7, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219"] },
  },
  setups: {
    end: endSetup(["109", "110", "111", "208", "209", "210"], floor9(14),
      "End stage: the stage sits at the 110 end. 103\u2013105 and 115\u2013117 are side-of-stage views."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "121", row: 10}, {L: "C", sec: "115", row: 8}, {L: "D", sec: "218", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Stage end inferred from the side and center-ice sections listed by RateYourSeats. Sections 107, 110 and 113 are drawn even though the guide does not list them; the partial 300 Level is not modeled. AHL hockey setup not added.",
  sources: [
    { label: "RateYourSeats: Toyota Arena sections", url: "https://www.rateyourseats.com/toyota-arena/seating/sections" },
  ],
  events: [],
};
