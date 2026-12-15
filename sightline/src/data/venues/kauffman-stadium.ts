import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const kauffmanStadium: Venue = {
  id: "kauffman-stadium", name: "Kauffman Stadium", city: "Kansas City", state: "MO", ceiling: 211, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 305, "rz0": 260, "rz1": 315, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 76, "first": 0, "centerNum": 64.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 309, "rx1": 329, "rz0": 319, "rz1": 339, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.0, "count": 72, "first": 0, "centerNum": 60.63, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "251", "252", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20"]},
    middle2: {"key": "middle", "name": "300 Level", "rx0": 333, "rx1": 353, "rz0": 343, "rz1": 363, "n": 2.4, "rows": 12, "y0": 86.5, "rise": 2.2, "count": 43, "first": 0, "centerNum": 36.21, "ids": ["303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 357, "rx1": 396, "rz0": 367, "rz1": 406, "n": 2.4, "rows": 22, "y0": 118.7, "rise": 2.6, "count": 66, "first": 0, "centerNum": 55.58, "ids": ["402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Royals): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "127", "row": 14}, {"L": "C", "sec": "112", "row": 12}, {"L": "D", "sec": "425", "row": 6}],
    baseball: [{"L": "A", "sec": "127", "row": 6}, {"L": "B", "sec": "116", "row": 10}, {"L": "C", "sec": "108", "row": 8}, {"L": "D", "sec": "425", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Diamond Club (126–129) is part of the 100s; Diamond Boxes and Crown seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Kauffman Stadium sections", url: "https://www.rateyourseats.com/kauffman-stadium/seating/sections" },
  ],
  events: [],
};
