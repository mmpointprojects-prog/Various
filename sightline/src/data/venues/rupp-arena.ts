import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower Level 11–44 / Upper Level 211–244
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const ruppArena: Venue = {
  id: "rupp-arena", name: "Rupp Arena at Central Bank Center", city: "Lexington", state: "KY", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "Lower Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 34, first: 0, centerNum: 11.5, ids: ["11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44"] },
    upper: { key: "upper", name: "Upper Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 34, first: 0, centerNum: 11.5, ids: ["211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244"] },
  },
  setups: {
    end: endSetup(["21", "22", "23", "24", "221", "222", "223", "224"], floor9(14),
      "End stage: the stage is placed at the 22\u201323 end (estimated). 14 and 31 are the basketball midcourt sections."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "39", row: 10}, {L: "C", sec: "31", row: 8}, {L: "D", sec: "239", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Ends inferred from midcourt sections 14 and 31; which end hosts the stage is estimated. Upper sections the guide skips are drawn anyway. Kentucky basketball setup not added.",
  sources: [
    { label: "RateYourSeats: Rupp Arena at Central Bank Center sections", url: "https://www.rateyourseats.com/rupp-arena/seating/sections" },
  ],
  events: [],
};
