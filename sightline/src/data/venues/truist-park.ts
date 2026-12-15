import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const truistPark: Venue = {
  id: "truist-park", name: "Truist Park", city: "Atlanta", state: "GA", ceiling: 210, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level (100s)", "rx0": 250, "rx1": 305, "rz0": 260, "rz1": 315, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 83, "first": 0, "centerNum": 60.5, "ids": ["107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30", "lx31", "lx32", "lx33", "lx34"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 309, "rx1": 329, "rz0": 319, "rz1": 339, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.0, "count": 71, "first": 0, "centerNum": 51.5, "ids": ["210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30"]},
    middle2: {"key": "middle", "name": "300 Level", "rx0": 333, "rx1": 357, "rz0": 343, "rz1": 367, "n": 2.4, "rows": 14, "y0": 86.5, "rise": 2.2, "count": 62, "first": 0, "centerNum": 45.0, "ids": ["312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20", "m2x21", "m2x22", "m2x23", "m2x24", "m2x25", "m2x26"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 361, "rx1": 396, "rz0": 371, "rz1": 406, "n": 2.4, "rows": 20, "y0": 123.1, "rise": 2.6, "count": 61, "first": 0, "centerNum": 46.5, "ids": ["410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Braves): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "126", "row": 14}, {"L": "C", "sec": "109", "row": 12}, {"L": "D", "sec": "426", "row": 6}],
    baseball: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "114", "row": 10}, {"L": "C", "sec": "107", "row": 8}, {"L": "D", "sec": "426", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Field-level clubs (Truist 1–9, Dugout 10–42, Delta Sky360 22–30) are not modeled.",
  sources: [
    { label: "RateYourSeats: Truist Park sections", url: "https://www.rateyourseats.com/truist-park/seating/sections" },
  ],
  events: [],
};
