import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const chaseField: Venue = {
  id: "chase-field", name: "Chase Field", city: "Phoenix", state: "AZ", ceiling: 181, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 316, "rz0": 260, "rz1": 326, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 76, "first": 0, "centerNum": 60.0, "ids": ["100W", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145W", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30"]},
    middle: {"key": "middle", "name": "Club Level (200s)", "rx0": 320, "rx1": 344, "rz0": 330, "rz1": 354, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.2, "count": 44, "first": 0, "centerNum": 32.0, "ids": ["200", "201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 348, "rx1": 396, "rz0": 358, "rz1": 406, "n": 2.4, "rows": 22, "y0": 88.7, "rise": 2.6, "count": 61, "first": 0, "centerNum": 46.5, "ids": ["300W", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332W", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Diamondbacks): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "122", "row": 14}, {"L": "C", "sec": "107", "row": 12}, {"L": "D", "sec": "316", "row": 6}],
    baseball: [{"L": "A", "sec": "122", "row": 6}, {"L": "B", "sec": "111", "row": 10}, {"L": "C", "sec": "103", "row": 8}, {"L": "D", "sec": "316", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Suites 210A–210I, field seats 1–9, lettered boxes and the Left Field Terrace are not modeled.",
  sources: [
    { label: "RateYourSeats: Chase Field sections", url: "https://www.rateyourseats.com/chase-field/seating/sections" },
  ],
  events: [],
};
