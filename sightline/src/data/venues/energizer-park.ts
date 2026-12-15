import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const energizerPark: Venue = {
  id: "energizer-park", name: "Energizer Park", city: "St. Louis", state: "MO", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Level 100", "rx0": 125, "rx1": 204, "rz0": 245, "rz1": 324, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 51, "first": 0, "centerNum": 46.5, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150"]},
    upper: {"key": "upper", "name": "Level 200", "rx0": 208, "rx1": 251, "rz0": 328, "rz1": 371, "n": 3, "rows": 16, "y0": 53.5, "rise": 2.6, "count": 52, "first": 0, "centerNum": 47.0, "ids": ["200", "201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "251"]},
  },
  setups: {
    end: stadiumEndSetup(["100", "142", "143", "144", "145", "146", "147", "148", "149", "150", "243", "244", "245", "246", "247", "248", "249", "250", "251"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (St. Louis City SC): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "121", "row": 14}, {"L": "C", "sec": "111", "row": 12}, {"L": "D", "sec": "221", "row": 6}],
    soccer: [{"L": "A", "sec": "108", "row": 6}, {"L": "B", "sec": "108", "row": 20}, {"L": "C", "sec": "146", "row": 8}, {"L": "D", "sec": "234", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the center-line sections 134 and 234. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Supporters (112), clubs (131–137, 231–237) and the ULTRA Club (242–251) are part of their rings; loge boxes are not modeled.",
  sources: [
    { label: "RateYourSeats: Energizer Park sections", url: "https://www.rateyourseats.com/energizer-park/seating/sections" },
  ],
  events: [],
};
