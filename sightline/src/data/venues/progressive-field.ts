import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const progressiveField: Venue = {
  id: "progressive-field", name: "Progressive Field", city: "Cleveland", state: "OH", ceiling: 206, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 307, "rz0": 260, "rz1": 317, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 105, "first": 0, "centerNum": 104.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160", "161", "162", "163", "164", "165", "166", "167", "168", "169", "170", "171", "172", "173", "174", "175", "176", "177", "178", "179", "180", "181", "182", "183", "184", "185", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20"]},
    middle: {"key": "middle", "name": "Club (326–348)", "rx0": 311, "rx1": 327, "rz0": 321, "rz1": 337, "n": 2.4, "rows": 10, "y0": 56.5, "rise": 2.0, "count": 43, "first": 0, "centerNum": 42.8, "ids": ["326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20"]},
    middle2: {"key": "middle", "name": "400 Level", "rx0": 331, "rx1": 355, "rz0": 341, "rz1": 365, "n": 2.4, "rows": 14, "y0": 82.5, "rise": 2.2, "count": 92, "first": 0, "centerNum": 5.0, "ids": ["403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453", "454", "455", "456", "457", "458", "459", "460", "461", "462", "463", "464", "465", "466", "467", "468", "469", "470", "471", "472", "473", "474", "475", "476", "477", "478", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 359, "rx1": 396, "rz0": 369, "rz1": 406, "n": 2.4, "rows": 20, "y0": 119.1, "rise": 2.6, "count": 65, "first": 0, "centerNum": 2.5, "ids": ["519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549", "550", "551", "552", "553", "554", "555", "556", "557", "558", "559", "560", "561", "562", "563", "564", "565", "566", "567", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "105", "106", "107", "108", "326", "327", "328", "329", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "519", "520", "521", "522", "523", "524", "525", "526"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Guardians): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "153", "row": 14}, {"L": "C", "sec": "132", "row": 12}, {"L": "D", "sec": "554", "row": 6}],
    baseball: [{"L": "A", "sec": "153", "row": 6}, {"L": "B", "sec": "138", "row": 10}, {"L": "C", "sec": "127", "row": 8}, {"L": "D", "sec": "554", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 300s (303–316) are not modeled.",
  sources: [
    { label: "RateYourSeats: Progressive Field sections", url: "https://www.rateyourseats.com/progressive-field/seating/sections" },
  ],
  events: [],
};
