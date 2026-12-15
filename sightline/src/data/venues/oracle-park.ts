import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const oraclePark: Venue = {
  id: "oracle-park", name: "Oracle Park", city: "San Francisco", state: "CA", ceiling: 176, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Box (100s)", "rx0": 250, "rx1": 319, "rz0": 260, "rz1": 329, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 72, "first": 0, "centerNum": 50.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20"]},
    middle: {"key": "middle", "name": "Club Level (200s)", "rx0": 323, "rx1": 348, "rz0": 333, "rz1": 358, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.2, "count": 55, "first": 0, "centerNum": 40.5, "ids": ["202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22"]},
    upper: {"key": "upper", "name": "View Level (300s)", "rx0": 352, "rx1": 396, "rz0": 362, "rz1": 406, "n": 2.4, "rows": 20, "y0": 88.7, "rise": 2.6, "count": 57, "first": 0, "centerNum": 41.5, "ids": ["302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22"]},
  },
  setups: {
    end: stadiumEndSetup(["146", "147", "148", "149", "150", "151", "152"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Giants): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "115", "row": 14}, {"L": "C", "sec": "101", "row": 12}, {"L": "D", "sec": "315", "row": 6}],
    baseball: [{"L": "A", "sec": "115", "row": 6}, {"L": "B", "sec": "105", "row": 10}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "315", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Lettered sections A–H are not modeled.",
  sources: [
    { label: "RateYourSeats: Oracle Park sections", url: "https://www.rateyourseats.com/oracle-park/seating/sections" },
  ],
  events: [],
};
