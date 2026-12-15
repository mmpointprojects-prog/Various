import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const buschStadium: Venue = {
  id: "busch-stadium", name: "Busch Stadium", city: "St. Louis", state: "MO", ceiling: 205, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field Level (130s–170s)", "rx0": 250, "rx1": 307, "rz0": 260, "rz1": 317, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 67, "first": 0, "centerNum": 52.5, "ids": ["131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160", "161", "162", "163", "164", "165", "166", "167", "168", "169", "170", "171", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26"]},
    middle: {"key": "middle", "name": "Loge (200s)", "rx0": 311, "rx1": 331, "rz0": 321, "rz1": 341, "n": 2.4, "rows": 12, "y0": 56.5, "rise": 2.0, "count": 73, "first": 0, "centerNum": 58.5, "ids": ["228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "251", "252", "253", "254", "255", "256", "257", "258", "259", "260", "261", "262", "263", "264", "265", "266", "267", "268", "269", "270", "271", "272", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28"]},
    middle2: {"key": "middle", "name": "Terrace (300s)", "rx0": 335, "rx1": 359, "rz0": 345, "rz1": 369, "n": 2.4, "rows": 14, "y0": 86.5, "rise": 2.2, "count": 68, "first": 0, "centerNum": 53.0, "ids": ["331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "352", "353", "354", "355", "356", "357", "358", "359", "360", "361", "362", "363", "364", "365", "366", "367", "368", "369", "370", "371", "372", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20", "m2x21", "m2x22", "m2x23", "m2x24", "m2x25", "m2x26"]},
    upper: {"key": "upper", "name": "Upper (400s)", "rx0": 363, "rx1": 395, "rz0": 373, "rz1": 405, "n": 2.4, "rows": 18, "y0": 123.1, "rise": 2.6, "count": 40, "first": 0, "centerNum": 39.0, "ids": ["431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453", "454", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16"]},
  },
  setups: {
    end: stadiumEndSetup(["431", "432", "433"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Cardinals): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "150", "row": 14}, {"L": "C", "sec": "137", "row": 12}, {"L": "D", "sec": "450", "row": 6}],
    baseball: [{"L": "A", "sec": "150", "row": 6}, {"L": "B", "sec": "141", "row": 10}, {"L": "C", "sec": "133", "row": 8}, {"L": "D", "sec": "450", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Outfield field-level sections (101–130, 172–197), bleachers and the Cardinals Club are not modeled.",
  sources: [
    { label: "RateYourSeats: Busch Stadium sections", url: "https://www.rateyourseats.com/busch-stadium/seating/sections" },
  ],
  events: [],
};
