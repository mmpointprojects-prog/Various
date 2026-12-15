import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const globeLifeField: Venue = {
  id: "globe-life-field", name: "Globe Life Field", city: "Arlington", state: "TX", ceiling: 200, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field (1–33)", "rx0": 250, "rx1": 269, "rz0": 260, "rz1": 279, "n": 2.4, "rows": 10, "y0": 5, "rise": 1.5, "count": 57, "first": 0, "centerNum": 44.5, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24"]},
    middle: {"key": "middle", "name": "100 Level", "rx0": 273, "rx1": 324, "rz0": 283, "rz1": 334, "n": 2.4, "rows": 24, "y0": 26.5, "rise": 2.0, "count": 66, "first": 0, "centerNum": 46.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24"]},
    middle2: {"key": "middle", "name": "200 Level", "rx0": 328, "rx1": 351, "rz0": 338, "rz1": 361, "n": 2.4, "rows": 12, "y0": 80.5, "rise": 2.2, "count": 70, "first": 0, "centerNum": 51.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20", "m2x21", "m2x22", "m2x23", "m2x24", "m2x25", "m2x26"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 355, "rx1": 396, "rz0": 365, "rz1": 406, "n": 2.4, "rows": 20, "y0": 112.7, "rise": 2.6, "count": 46, "first": 0, "centerNum": 36.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20"]},
  },
  setups: {
    end: stadiumEndSetup(["142"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Rangers): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "17", "row": 10}, {"L": "C", "sec": "6", "row": 10}, {"L": "D", "sec": "314", "row": 6}],
    baseball: [{"L": "A", "sec": "17", "row": 6}, {"L": "B", "sec": "9", "row": 10}, {"L": "C", "sec": "3", "row": 8}, {"L": "D", "sec": "314", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Sky Boxes and Home Plate Suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Globe Life Field sections", url: "https://www.rateyourseats.com/globe-life-field/seating/sections" },
  ],
  events: [],
};
