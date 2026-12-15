import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const rateField: Venue = {
  id: "rate-field", name: "Rate Field", city: "Chicago", state: "IL", ceiling: 179, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Main Level (100s)", "rx0": 250, "rx1": 321, "rz0": 260, "rz1": 331, "n": 2.4, "rows": 32, "y0": 5, "rise": 1.5, "count": 85, "first": 0, "centerNum": 74.5, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160", "161", "162", "163", "164", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20"]},
    middle: {"key": "middle", "name": "Club Level (300s)", "rx0": 325, "rx1": 344, "rz0": 335, "rz1": 354, "n": 2.4, "rows": 10, "y0": 59.5, "rise": 2.2, "count": 83, "first": 0, "centerNum": 72.75, "ids": ["311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "352", "353", "354", "355", "356", "357", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30", "mx31", "mx32", "mx33", "mx34", "mx35", "mx36"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 348, "rx1": 396, "rz0": 358, "rz1": 406, "n": 2.4, "rows": 22, "y0": 87.3, "rise": 2.6, "count": 47, "first": 0, "centerNum": 41.19, "ids": ["506", "508", "510", "512", "514", "516", "518", "520", "522", "524", "526", "528", "530", "532", "534", "536", "538", "540", "542", "544", "546", "548", "550", "552", "554", "556", "558", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (White Sox): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "132", "row": 14}, {"L": "C", "sec": "115", "row": 12}, {"L": "D", "sec": "542", "row": 6}],
    baseball: [{"L": "A", "sec": "132", "row": 6}, {"L": "B", "sec": "120", "row": 10}, {"L": "C", "sec": "111", "row": 8}, {"L": "D", "sec": "542", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 500 Level uses even numbers, as sold.",
  sources: [
    { label: "RateYourSeats: Rate Field sections", url: "https://www.rateyourseats.com/rate-field/seating/sections" },
  ],
  events: [],
};
