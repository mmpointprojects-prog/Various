import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const everbankStadium: Venue = {
  id: "everbank-stadium", name: "EverBank Stadium", city: "Jacksonville", state: "FL", ceiling: 211, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 213, "rz0": 245, "rz1": 333, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 50, "first": 0, "centerNum": 21.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 217, "rx1": 259, "rz0": 337, "rz1": 379, "n": 3, "rows": 18, "y0": 65.5, "rise": 2.2, "count": 45, "first": 0, "centerNum": 21.5, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 263, "rx1": 323, "rz0": 383, "rz1": 443, "n": 3, "rows": 25, "y0": 110.9, "rise": 2.6, "count": 54, "first": 0, "centerNum": 23.22, "ids": ["403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26"]},
  },
  setups: {
    end: stadiumEndSetup(["118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "219", "220", "221", "222", "223", "224", "225", "226", "430", "431"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Jaguars): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "147", "row": 14}, {"L": "C", "sec": "137", "row": 12}, {"L": "D", "sec": "403", "row": 6}],
    football: [{"L": "A", "sec": "135", "row": 6}, {"L": "B", "sec": "135", "row": 20}, {"L": "C", "sec": "123", "row": 8}, {"L": "D", "sec": "413", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Clubs 107–112, 134–139, 207–212 and 234–239 are part of their rings. The 400 Level sits on the sidelines only. Field-level clubs 7–12 and 34–39 are not modeled.",
  sources: [
    { label: "RateYourSeats: EverBank Stadium sections", url: "https://www.rateyourseats.com/everbank-stadium/seating/sections" },
  ],
  events: [],
};
