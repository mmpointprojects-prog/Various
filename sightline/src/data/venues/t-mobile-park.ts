import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const tMobilePark: Venue = {
  id: "t-mobile-park", name: "T-Mobile Park", city: "Seattle", state: "WA", ceiling: 181, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Main Level (100s)", "rx0": 250, "rx1": 316, "rz0": 260, "rz1": 326, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 82, "first": 0, "centerNum": 69.0, "ids": ["102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "180", "181", "182", "183", "184", "185", "186", "187", "188", "189", "190", "191", "192", "193", "194", "195", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16"]},
    middle: {"key": "middle", "name": "Terrace Club (200s)", "rx0": 320, "rx1": 344, "rz0": 330, "rz1": 354, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.2, "count": 63, "first": 0, "centerNum": 53.01, "ids": ["211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24"]},
    upper: {"key": "upper", "name": "View Level (300s)", "rx0": 348, "rx1": 396, "rz0": 358, "rz1": 406, "n": 2.4, "rows": 22, "y0": 88.7, "rise": 2.6, "count": 68, "first": 0, "centerNum": 58.0, "ids": ["306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24"]},
  },
  setups: {
    end: stadiumEndSetup(["193", "194", "195"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Mariners): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "130", "row": 14}, {"L": "C", "sec": "114", "row": 12}, {"L": "D", "sec": "330", "row": 6}],
    baseball: [{"L": "A", "sec": "130", "row": 6}, {"L": "B", "sec": "119", "row": 10}, {"L": "C", "sec": "110", "row": 8}, {"L": "D", "sec": "330", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 180s and 190s (outfield) follow the 150s in the 100s ring. Press Club seats are not modeled.",
  sources: [
    { label: "RateYourSeats: T-Mobile Park sections", url: "https://www.rateyourseats.com/t-mobile-park/seating/sections" },
  ],
  events: [],
};
