import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const empowerFieldAtMileHigh: Venue = {
  id: "empower-field-at-mile-high", name: "Empower Field at Mile High", city: "Denver", state: "CO", ceiling: 219, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 210, "rz0": 245, "rz1": 330, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 36, "first": 0, "centerNum": 14.0, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135"]},
    middle: {"key": "middle", "name": "300 Level (Club and terrace)", "rx0": 214, "rx1": 254, "rz0": 334, "rz1": 374, "n": 3, "rows": 18, "y0": 65.5, "rise": 2.2, "count": 47, "first": 0, "centerNum": 23.0, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 258, "rx1": 323, "rz0": 378, "rz1": 443, "n": 3, "rows": 28, "y0": 110.9, "rise": 2.6, "count": 43, "first": 0, "centerNum": 21.0, "ids": ["500", "501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542"]},
  },
  setups: {
    end: stadiumEndSetup(["111", "112", "113", "114", "115", "116", "117", "319", "320", "321", "322", "323", "324", "325", "326", "327", "518", "519", "520", "521", "522", "523", "524"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Broncos): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "132", "row": 14}, {"L": "C", "sec": "125", "row": 12}, {"L": "D", "sec": "542", "row": 6}],
    football: [{"L": "A", "sec": "123", "row": 6}, {"L": "B", "sec": "123", "row": 20}, {"L": "C", "sec": "114", "row": 8}, {"L": "D", "sec": "510", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club Level 300–315 and 331–346 share the 300s ring. The partial 200s (228–236) and field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Empower Field at Mile High sections", url: "https://www.rateyourseats.com/empower-field-at-mile-high/seating/sections" },
  ],
  events: [],
};
