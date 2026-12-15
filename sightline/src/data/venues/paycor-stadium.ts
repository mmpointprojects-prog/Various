import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const paycorStadium: Venue = {
  id: "paycor-stadium", name: "Paycor Stadium", city: "Cincinnati", state: "OH", ceiling: 205, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 217, "rz0": 245, "rz1": 337, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 60, "first": 0, "centerNum": 24.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156", "157", "158", "159", "160"]},
    middle: {"key": "middle", "name": "Club Level (200s)", "rx0": 221, "rx1": 249, "rz0": 341, "rz1": 369, "n": 3, "rows": 12, "y0": 65.5, "rise": 2.2, "count": 64, "first": 0, "centerNum": 24.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 253, "rx1": 323, "rz0": 373, "rz1": 443, "n": 3, "rows": 28, "y0": 97.7, "rise": 2.6, "count": 49, "first": 0, "centerNum": 24.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "ux16", "ux17"]},
  },
  setups: {
    end: stadiumEndSetup(["120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Bengals): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "155", "row": 14}, {"L": "C", "sec": "143", "row": 12}, {"L": "D", "sec": "302", "row": 6}],
    football: [{"L": "A", "sec": "140", "row": 6}, {"L": "B", "sec": "140", "row": 20}, {"L": "C", "sec": "125", "row": 8}, {"L": "D", "sec": "313", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The Club Level sits on the sidelines only and the 300 Level does not wrap the north end. Field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Paycor Stadium sections", url: "https://www.rateyourseats.com/paycor-stadium/seating/sections" },
  ],
  events: [],
};
