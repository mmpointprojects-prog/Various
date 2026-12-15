import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const huntingtonBankField: Venue = {
  id: "huntington-bank-field", name: "Huntington Bank Field", city: "Cleveland", state: "OH", ceiling: 200, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 219, "rz0": 245, "rz1": 339, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 49, "first": 0, "centerNum": 19.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149"]},
    middle: {"key": "middle", "name": "Club Seats (300s)", "rx0": 223, "rx1": 252, "rz0": 343, "rz1": 372, "n": 3, "rows": 12, "y0": 65.5, "rise": 2.2, "count": 51, "first": 0, "centerNum": 19.5, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 256, "rx1": 323, "rz0": 376, "rz1": 443, "n": 3, "rows": 26, "y0": 97.7, "rise": 2.6, "count": 51, "first": 0, "centerNum": 20.3, "ids": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14"]},
  },
  setups: {
    end: stadiumEndSetup(["117", "118", "119", "120", "121", "122", "123", "124", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "524", "525"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Browns): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "145", "row": 14}, {"L": "C", "sec": "135", "row": 12}, {"L": "D", "sec": "544", "row": 6}],
    football: [{"L": "A", "sec": "133", "row": 6}, {"L": "B", "sec": "133", "row": 20}, {"L": "C", "sec": "121", "row": 8}, {"L": "D", "sec": "509", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the field is placed from the published midfield sections (108–109 and 133–134). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. 200 and 400 level suites and field sections are not modeled.",
  sources: [
    { label: "RateYourSeats: Huntington Bank Field sections", url: "https://www.rateyourseats.com/huntington-bank-field/seating/sections" },
  ],
  events: [],
};
