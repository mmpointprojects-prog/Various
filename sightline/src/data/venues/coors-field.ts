import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const coorsField: Venue = {
  id: "coors-field", name: "Coors Field", city: "Denver", state: "CO", ceiling: 176, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 319, "rz0": 260, "rz1": 329, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 84, "first": 0, "centerNum": 73.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24"]},
    middle: {"key": "middle", "name": "Club Level (200s)", "rx0": 323, "rx1": 343, "rz0": 333, "rz1": 353, "n": 2.4, "rows": 10, "y0": 56.5, "rise": 2.2, "count": 58, "first": 0, "centerNum": 50.4, "ids": ["214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24"]},
    upper: {"key": "upper", "name": "Upper Level (300s)", "rx0": 347, "rx1": 396, "rz0": 357, "rz1": 406, "n": 2.4, "rows": 22, "y0": 84.3, "rise": 2.6, "count": 77, "first": 0, "centerNum": 66.92, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28", "ux29", "ux30"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Rockies): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "132", "row": 14}, {"L": "C", "sec": "115", "row": 12}, {"L": "D", "sec": "329", "row": 6}],
    baseball: [{"L": "A", "sec": "132", "row": 6}, {"L": "B", "sec": "120", "row": 10}, {"L": "C", "sec": "111", "row": 8}, {"L": "D", "sec": "329", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed at the middle of the infield sections (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 200s (201–209) and the Rockpile (401–403) are not modeled.",
  sources: [
    { label: "RateYourSeats: Coors Field sections", url: "https://www.rateyourseats.com/coors-field/seating/sections" },
  ],
  events: [],
};
