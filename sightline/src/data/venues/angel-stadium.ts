import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const angelStadium: Venue = {
  id: "angel-stadium", name: "Angel Stadium", city: "Anaheim", state: "CA", ceiling: 220, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field Level (100s)", "rx0": 250, "rx1": 302, "rz0": 260, "rz1": 312, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 63, "first": 0, "centerNum": 48.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28"]},
    middle: {"key": "middle", "name": "Club Level (300s)", "rx0": 306, "rx1": 324, "rz0": 316, "rz1": 334, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.0, "count": 87, "first": 0, "centerNum": 66.98, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30", "mx31", "mx32", "mx33", "mx34", "mx35", "mx36", "mx37", "mx38", "mx39", "mx40", "mx41", "mx42", "mx43"]},
    middle2: {"key": "middle", "name": "Terrace (400s)", "rx0": 328, "rx1": 354, "rz0": 338, "rz1": 364, "n": 2.4, "rows": 16, "y0": 86.5, "rise": 2.2, "count": 64, "first": 0, "centerNum": 50.0, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20", "m2x21", "m2x22", "m2x23", "m2x24", "m2x25", "m2x26", "m2x27", "m2x28"]},
    upper: {"key": "upper", "name": "View Level (500s)", "rx0": 358, "rx1": 395, "rz0": 368, "rz1": 405, "n": 2.4, "rows": 22, "y0": 127.5, "rise": 2.6, "count": 72, "first": 0, "centerNum": 56.0, "ids": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28", "ux29", "ux30", "ux31", "ux32"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Angels): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "118", "row": 14}, {"L": "C", "sec": "105", "row": 12}, {"L": "D", "sec": "521", "row": 6}],
    baseball: [{"L": "A", "sec": "118", "row": 6}, {"L": "B", "sec": "109", "row": 10}, {"L": "C", "sec": "102", "row": 8}, {"L": "D", "sec": "521", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Lexus Diamond Club (114–122) is part of the 100s. The outfield 200s are not modeled; the model has room for four levels.",
  sources: [
    { label: "RateYourSeats: Angel Stadium sections", url: "https://www.rateyourseats.com/angel-stadium/seating/sections" },
  ],
  events: [],
};
