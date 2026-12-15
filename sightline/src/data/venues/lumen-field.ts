import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const lumenField: Venue = {
  id: "lumen-field", name: "Lumen Field", city: "Seattle", state: "WA", ceiling: 202, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 214, "rz0": 245, "rz1": 334, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 52, "first": 0, "centerNum": 48.0, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 218, "rx1": 247, "rz0": 338, "rz1": 367, "n": 3, "rows": 12, "y0": 62.5, "rise": 2.2, "count": 52, "first": 0, "centerNum": 45.0, "ids": ["203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 251, "rx1": 323, "rz0": 371, "rz1": 443, "n": 3, "rows": 28, "y0": 94.7, "rise": 2.6, "count": 45, "first": 0, "centerNum": 44.5, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344"]},
  },
  setups: {
    end: stadiumEndSetup(["100", "144", "145", "146", "147", "148", "149", "150", "151", "300", "301", "302", "303", "341", "342", "343", "344"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Seahawks, Sounders): the field runs north to south."),
    soccer: soccerSetup("Soccer (Seahawks, Sounders): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "122", "row": 14}, {"L": "C", "sec": "112", "row": 12}, {"L": "D", "sec": "322", "row": 6}],
    football: [{"L": "A", "sec": "109", "row": 6}, {"L": "B", "sec": "109", "row": 20}, {"L": "C", "sec": "148", "row": 8}, {"L": "D", "sec": "333", "row": 8}],
    soccer: [{"L": "A", "sec": "109", "row": 6}, {"L": "B", "sec": "109", "row": 20}, {"L": "C", "sec": "148", "row": 8}, {"L": "D", "sec": "333", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 200 Level sits on the sidelines only (Club Seats 205–213 and 231–239). Field seats, Pitchside and the supporters' section are not modeled.",
  sources: [
    { label: "RateYourSeats: Lumen Field sections", url: "https://www.rateyourseats.com/lumen-field/seating/sections" },
  ],
  events: [],
};
