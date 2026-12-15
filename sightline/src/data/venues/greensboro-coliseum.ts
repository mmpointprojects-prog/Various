import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 101–132 / 200 Level 201–240
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const greensboroColiseum: Venue = {
  id: "greensboro-coliseum", name: "Greensboro Coliseum", city: "Greensboro", state: "NC", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 32, first: 0, centerNum: 16, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132"] },
    upper: { key: "upper", name: "200 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 40, first: 0, centerNum: 20.12, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240"] },
  },
  setups: {
    end: endSetup(["115", "116", "117", "118", "119", "219", "220", "221", "222", "223", "224"], floor9(14),
      "End stage: the stage sits at the 117 end. 108\u2013112 and 122\u2013126 are side-of-stage views."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "101", row: 10}, {L: "C", sec: "125", row: 8}, {L: "D", sec: "201", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Stage end inferred from the side-of-stage sections listed by RateYourSeats. Spartan Spot and ringside seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Greensboro Coliseum sections", url: "https://www.rateyourseats.com/greensboro-coliseum/seating/sections" },
  ],
  events: [],
};
