import type { Venue } from '../../lib/types.ts';
import { baseballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const yankeeStadium: Venue = {
  id: "yankee-stadium", name: "Yankee Stadium", city: "Bronx", state: "NY", ceiling: 210, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level (Field)", "rx0": 250, "rx1": 305, "rz0": 260, "rz1": 315, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 64, "first": 0, "centerNum": 49.0, "ids": ["103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30"]},
    middle: {"key": "middle", "name": "200 Level (Main)", "rx0": 309, "rx1": 333, "rz0": 319, "rz1": 343, "n": 2.4, "rows": 14, "y0": 56.5, "rise": 2.0, "count": 63, "first": 0, "centerNum": 50.5, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24"]},
    middle2: {"key": "middle", "name": "300 Level (Terrace)", "rx0": 337, "rx1": 357, "rz0": 347, "rz1": 367, "n": 2.4, "rows": 12, "y0": 90.5, "rise": 2.2, "count": 50, "first": 0, "centerNum": 40.0, "ids": ["305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20"]},
    upper: {"key": "upper", "name": "400 Level (Grandstand)", "rx0": 361, "rx1": 396, "rz0": 371, "rz1": 406, "n": 2.4, "rows": 20, "y0": 122.7, "rise": 2.6, "count": 50, "first": 0, "centerNum": 40.0, "ids": ["405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Yankees, NYCFC): home plate is at the south end and center field to the north."),
    soccer: soccerSetup("Soccer (Yankees, NYCFC): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "120", "row": 14}, {"L": "C", "sec": "107", "row": 12}, {"L": "D", "sec": "420", "row": 6}],
    baseball: [{"L": "A", "sec": "120", "row": 6}, {"L": "B", "sec": "111", "row": 10}, {"L": "C", "sec": "104", "row": 8}, {"L": "D", "sec": "420", "row": 8}],
    soccer: [{"L": "A", "sec": "104", "row": 6}, {"L": "B", "sec": "104", "row": 20}, {"L": "C", "sec": "103", "row": 8}, {"L": "D", "sec": "433", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Field MVP sections (115–125) are part of the 100s; A/B splits (114B, 120A/B, 434B) are drawn as one section. The Delta Sky360 Suite (218–222) is drawn as normal 200s.",
  sources: [
    { label: "RateYourSeats: Yankee Stadium sections", url: "https://www.rateyourseats.com/yankee-stadium/seating/sections" },
  ],
  events: [],
};
