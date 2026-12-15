import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const nationalsPark: Venue = {
  id: "nationals-park", name: "Nationals Park", city: "Washington", state: "DC", ceiling: 206, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 307, "rz0": 260, "rz1": 317, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 68, "first": 0, "centerNum": 55.0, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 311, "rx1": 331, "rz0": 321, "rz1": 341, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.0, "count": 69, "first": 0, "centerNum": 55.81, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26"]},
    middle2: {"key": "middle", "name": "300 Level", "rx0": 335, "rx1": 355, "rz0": 345, "rz1": 365, "n": 2.4, "rows": 12, "y0": 86.5, "rise": 2.2, "count": 37, "first": 0, "centerNum": 29.93, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 359, "rx1": 396, "rz0": 369, "rz1": 406, "n": 2.4, "rows": 20, "y0": 118.7, "rise": 2.6, "count": 40, "first": 0, "centerNum": 32.35, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "416", "417", "418", "419", "420", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Nationals): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "121", "row": 14}, {"L": "C", "sec": "107", "row": 12}, {"L": "D", "sec": "416", "row": 6}],
    baseball: [{"L": "A", "sec": "121", "row": 6}, {"L": "B", "sec": "111", "row": 10}, {"L": "C", "sec": "104", "row": 8}, {"L": "D", "sec": "416", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed at the middle of the infield sections (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates.",
  sources: [
    { label: "RateYourSeats: Nationals Park sections", url: "https://www.rateyourseats.com/nationals-park/seating/sections" },
  ],
  events: [],
};
