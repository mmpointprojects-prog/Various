import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 101–118 / 200 Level 201–212
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const additionFinancialArena: Venue = {
  id: "addition-financial-arena", name: "Addition Financial Arena", city: "Orlando", state: "FL", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 18, first: 0, centerNum: 9.5, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118"] },
    upper: { key: "upper", name: "200 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 12, first: 0, centerNum: 6.17, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212"] },
  },
  setups: {
    end: endSetup(["110", "111", "207", "208"], floor9(14),
      "End stage: the stage is placed at the 110\u2013111 end (estimated). 106 and 115 are the basketball midcourt sections."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "101", row: 10}, {L: "C", sec: "115", row: 8}, {L: "D", sec: "201", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Ends inferred from midcourt sections 106 and 115; which end hosts the stage is estimated. The 200 Level is drawn as a full ring. UCF basketball setup not added.",
  sources: [
    { label: "RateYourSeats: Addition Financial Arena sections", url: "https://www.rateyourseats.com/addition-financial-arena/seating/sections" },
  ],
  events: [],
};
