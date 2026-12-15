import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const greatAmericanBallPark: Venue = {
  id: "great-american-ball-park", name: "Great American Ball Park", city: "Cincinnati", state: "OH", ceiling: 185, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100s", "rx0": 250, "rx1": 314, "rz0": 260, "rz1": 324, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 76, "first": 0, "centerNum": 60.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30"]},
    middle: {"key": "middle", "name": "400s", "rx0": 318, "rx1": 346, "rz0": 328, "rz1": 356, "n": 2.4, "rows": 14, "y0": 56.5, "rise": 2.2, "count": 63, "first": 0, "centerNum": 49.74, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26"]},
    upper: {"key": "upper", "name": "500s", "rx0": 350, "rx1": 396, "rz0": 360, "rz1": 406, "n": 2.4, "rows": 22, "y0": 93.1, "rise": 2.6, "count": 53, "first": 0, "centerNum": 41.84, "ids": ["509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Reds): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "123", "row": 14}, {"L": "C", "sec": "108", "row": 12}, {"L": "D", "sec": "524", "row": 6}],
    baseball: [{"L": "A", "sec": "123", "row": 6}, {"L": "B", "sec": "112", "row": 10}, {"L": "C", "sec": "104", "row": 8}, {"L": "D", "sec": "524", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Scout Seats (122–126) are part of the 100s. Diamond Seats 1–5, Scout 22–25 and the club (220–228, 301–307) are not modeled.",
  sources: [
    { label: "RateYourSeats: Great American Ball Park sections", url: "https://www.rateyourseats.com/great-american-ball-park/seating/sections" },
  ],
  events: [],
};
