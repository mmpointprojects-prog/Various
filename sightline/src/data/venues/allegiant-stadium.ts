import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const allegiantStadium: Venue = {
  id: "allegiant-stadium", name: "Allegiant Stadium", city: "Las Vegas", state: "NV", ceiling: 252, openAir: false,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 195, "rz0": 245, "rz1": 315, "n": 3, "rows": 35, "y0": 5, "rise": 1.5, "count": 44, "first": 0, "centerNum": 0.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 199, "rx1": 224, "rz0": 319, "rz1": 344, "n": 3, "rows": 14, "y0": 64.0, "rise": 2.0, "count": 48, "first": 0, "centerNum": 0.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "242", "243", "244", "245", "246", "247", "248"]},
    middle2: {"key": "middle", "name": "300 Level", "rx0": 228, "rx1": 270, "rz0": 348, "rz1": 390, "n": 3, "rows": 22, "y0": 98.0, "rise": 2.2, "count": 48, "first": 0, "centerNum": 0.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 274, "rx1": 323, "rz0": 394, "rz1": 443, "n": 3, "rows": 25, "y0": 152.2, "rise": 2.6, "count": 48, "first": 0, "centerNum": 43.0, "ids": ["406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "142", "143", "144", "201", "202", "203", "204", "205", "245", "246", "247", "248", "301", "302", "303", "304", "305", "345", "346", "347", "348"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Raiders): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "123", "row": 14}, {"L": "C", "sec": "114", "row": 12}, {"L": "D", "sec": "429", "row": 6}],
    football: [{"L": "A", "sec": "112", "row": 6}, {"L": "B", "sec": "112", "row": 20}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "437", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club sections 109–115 and 131–137 are part of the 100 Level ring. The 200 Level is split by suites along both sidelines, and the 400 Level does not wrap the end zones.",
  sources: [
    { label: "RateYourSeats: Allegiant Stadium sections", url: "https://www.rateyourseats.com/allegiant-stadium/seating/sections" },
  ],
  events: [],
};
