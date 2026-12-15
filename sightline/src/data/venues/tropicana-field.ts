import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const tropicanaField: Venue = {
  id: "tropicana-field", name: "Tropicana Field", city: "St. Petersburg", state: "FL", ceiling: 171, openAir: false,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 321, "rz0": 260, "rz1": 331, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 70, "first": 0, "centerNum": 59.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 325, "rx1": 346, "rz0": 335, "rz1": 356, "n": 2.4, "rows": 10, "y0": 56.5, "rise": 2.2, "count": 38, "first": 0, "centerNum": 32.03, "ids": ["203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 350, "rx1": 396, "rz0": 360, "rz1": 406, "n": 2.4, "rows": 20, "y0": 84.3, "rise": 2.6, "count": 41, "first": 0, "centerNum": 34.56, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Rays): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "125", "row": 14}, {"L": "C", "sec": "111", "row": 12}, {"L": "D", "sec": "314", "row": 6}],
    baseball: [{"L": "A", "sec": "125", "row": 6}, {"L": "B", "sec": "115", "row": 10}, {"L": "C", "sec": "107", "row": 8}, {"L": "D", "sec": "314", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed at the middle of the infield sections (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The odd-numbered upper 340s–350s and infield suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Tropicana Field sections", url: "https://www.rateyourseats.com/tropicana-field/seating/sections" },
  ],
  events: [],
};
