import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const acrisureStadium: Venue = {
  id: "acrisure-stadium", name: "Acrisure Stadium", city: "Pittsburgh", state: "PA", ceiling: 218, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 215, "rz0": 245, "rz1": 335, "n": 3, "rows": 38, "y0": 5, "rise": 1.5, "count": 52, "first": 0, "centerNum": 47.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152"]},
    middle: {"key": "middle", "name": "200 Level (clubs)", "rx0": 219, "rx1": 249, "rz0": 339, "rz1": 369, "n": 3, "rows": 14, "y0": 68.5, "rise": 2.2, "count": 48, "first": 0, "centerNum": 45.5, "ids": ["mx1", "mx2", "mx3", "mx4", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 253, "rx1": 323, "rz0": 373, "rz1": 443, "n": 3, "rows": 30, "y0": 105.1, "rise": 2.6, "count": 47, "first": 0, "centerNum": 45.0, "ids": ["ux1", "ux2", "ux3", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "144", "145", "146", "147", "148", "149", "150", "151", "152"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Steelers): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "123", "row": 14}, {"L": "C", "sec": "112", "row": 12}, {"L": "D", "sec": "522", "row": 6}],
    football: [{"L": "A", "sec": "109", "row": 6}, {"L": "B", "sec": "109", "row": 20}, {"L": "C", "sec": "149", "row": 8}, {"L": "D", "sec": "534", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Champions Club 148–150 is part of the 100 Level ring. The North Club (001–015), Field Clubs and suites are not modeled; the 200 and 500 levels do not wrap the open south end.",
  sources: [
    { label: "RateYourSeats: Acrisure Stadium sections", url: "https://www.rateyourseats.com/acrisure-stadium/seating/sections" },
  ],
  events: [],
};
