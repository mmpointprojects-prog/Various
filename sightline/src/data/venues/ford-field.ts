import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const fordField: Venue = {
  id: "ford-field", name: "Ford Field", city: "Detroit", state: "MI", ceiling: 199, openAir: false,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 219, "rz0": 245, "rz1": 339, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 42, "first": 0, "centerNum": 16.5, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 223, "rx1": 263, "rz0": 343, "rz1": 383, "n": 3, "rows": 16, "y0": 65.5, "rise": 2.2, "count": 46, "first": 0, "centerNum": 18.07, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 267, "rx1": 323, "rz0": 387, "rz1": 443, "n": 3, "rows": 22, "y0": 106.5, "rise": 2.6, "count": 48, "first": 0, "centerNum": 18.86, "ids": ["315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15"]},
  },
  setups: {
    end: stadiumEndSetup(["113", "114", "115", "116", "117", "118", "119", "120", "215", "216", "217", "218", "219", "220", "221", "222", "223", "330", "331", "332", "333", "334", "335", "336", "337", "338"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Lions): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "138", "row": 14}, {"L": "C", "sec": "129", "row": 12}, {"L": "D", "sec": "315", "row": 6}],
    football: [{"L": "A", "sec": "127", "row": 6}, {"L": "B", "sec": "127", "row": 20}, {"L": "C", "sec": "116", "row": 8}, {"L": "D", "sec": "322", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 300 Level is listed only for 315–347 (one side and the ends); the rest is suites. Field seats A–K and standing room are not modeled.",
  sources: [
    { label: "RateYourSeats: Ford Field sections", url: "https://www.rateyourseats.com/ford-field/seating/sections" },
  ],
  events: [],
};
