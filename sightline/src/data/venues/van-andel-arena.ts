import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 101–128 / 200 Level 201–228 / Upper Box 301–316
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const vanAndelArena: Venue = {
  id: "van-andel-arena", name: "Van Andel Arena", city: "Grand Rapids", state: "MI", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 19, first: 0, centerNum: 9.5, ids: ["101", "102", "104", "106", "107", "108", "109", "110", "112", "114", "116", "118", "120", "121", "122", "123", "124", "126", "128"] },
    middle: { key: "middle", name: "200 Level", rx0: 94, rx1: 108, rz0: 152, rz1: 166, n: 3.0, rows: 8, y0: 45.4, rise: 2.0, count: 19, first: 0, centerNum: 9.5, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "220", "221", "222", "223", "224", "225", "226", "227", "228"] },
    upper: { key: "upper", name: "Upper Box", rx0: 114, rx1: 151, rz0: 172, rz1: 209, n: 2.8, rows: 17, y0: 73.4, rise: 2.4, count: 16, first: 0, centerNum: 7.92, ids: ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316"] },
  },
  setups: {
    end: endSetup(["114", "116", "210", "220", "308", "309", "310"], floor9(14),
      "End stage: the stage sits at the 112\u2013114 end. 107\u2013109 and 121\u2013123 are side-of-stage views."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "101", row: 10}, {L: "C", sec: "122", row: 8}, {L: "D", sec: "301", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Lower sections follow the guide's irregular list; the 200 Level gap (211\u2013219) is drawn closed up, so 200-level angles are approximate. Griffins AHL setup not added.",
  sources: [
    { label: "RateYourSeats: Van Andel Arena sections", url: "https://www.rateyourseats.com/van-andel-arena/seating/sections" },
  ],
  events: [],
};
