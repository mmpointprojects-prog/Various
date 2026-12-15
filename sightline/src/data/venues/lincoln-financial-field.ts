import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const lincolnFinancialField: Venue = {
  id: "lincoln-financial-field", name: "Lincoln Financial Field", city: "Philadelphia", state: "PA", ceiling: 204, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 222, "rz0": 245, "rz1": 342, "n": 3, "rows": 38, "y0": 5, "rise": 1.5, "count": 38, "first": 0, "centerNum": 28.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138"]},
    middle: {"key": "middle", "name": "Club Level", "rx0": 226, "rx1": 249, "rz0": 346, "rz1": 369, "n": 3, "rows": 10, "y0": 68.5, "rise": 2.2, "count": 40, "first": 0, "centerNum": 30.0, "ids": ["C1", "C2", "C3", "C4", "C5", "C6", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "C15", "C16", "C17", "C18", "C19", "C20", "C21", "C22", "C23", "C24", "C25", "C26", "C27", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "C35", "C36", "C37", "C38", "C39", "C40"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 253, "rx1": 323, "rz0": 373, "rz1": 443, "n": 3, "rows": 28, "y0": 96.3, "rise": 2.6, "count": 44, "first": 0, "centerNum": 34.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244"]},
  },
  setups: {
    end: stadiumEndSetup(["127", "128", "129", "130", "131", "132", "232", "233", "234", "235", "236", "237", "238"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Eagles): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "111", "row": 14}, {"L": "C", "sec": "103", "row": 12}, {"L": "D", "sec": "213", "row": 6}],
    football: [{"L": "A", "sec": "101", "row": 6}, {"L": "B", "sec": "101", "row": 20}, {"L": "C", "sec": "129", "row": 8}, {"L": "D", "sec": "224", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club Level sections C7–C14 and C28–C34 are suites and drawn empty. Field seats, the Tunnel Club and terraces are not modeled.",
  sources: [
    { label: "RateYourSeats: Lincoln Financial Field sections", url: "https://www.rateyourseats.com/lincoln-financial-field/seating/sections" },
  ],
  events: [],
};
