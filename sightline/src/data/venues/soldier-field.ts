import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const soldierField: Venue = {
  id: "soldier-field", name: "Soldier Field", city: "Chicago", state: "IL", ceiling: 174, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 235, "rz0": 245, "rz1": 355, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 55, "first": 0, "centerNum": 48.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155"]},
    middle: {"key": "middle", "name": "Mezzanine (200s)", "rx0": 239, "rx1": 273, "rz0": 359, "rz1": 393, "n": 3, "rows": 12, "y0": 65.5, "rise": 2.2, "count": 55, "first": 0, "centerNum": 48.5, "ids": ["202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "251", "252", "253", "254", "255", "256"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 277, "rx1": 323, "rz0": 397, "rz1": 443, "n": 3, "rows": 16, "y0": 97.7, "rise": 2.6, "count": 56, "first": 0, "centerNum": 49.5, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "352", "353", "354", "355", "356"]},
  },
  setups: {
    end: stadiumEndSetup(["145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "246", "247", "248", "249", "250", "251", "252", "253", "254", "255", "346", "347", "348", "349", "350", "351", "352", "353", "354", "355"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Bears, Chicago Fire): the field runs north to south."),
    soccer: soccerSetup("Soccer (Bears, Chicago Fire): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "122", "row": 14}, {"L": "C", "sec": "111", "row": 12}, {"L": "D", "sec": "323", "row": 6}],
    football: [{"L": "A", "sec": "108", "row": 6}, {"L": "B", "sec": "108", "row": 20}, {"L": "C", "sec": "149", "row": 8}, {"L": "D", "sec": "337", "row": 8}],
    soccer: [{"L": "A", "sec": "108", "row": 6}, {"L": "B", "sec": "108", "row": 20}, {"L": "C", "sec": "149", "row": 8}, {"L": "D", "sec": "337", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. United Club (202–216, 301–317) and Premier Club (108, 110) are part of their rings. The 400s (427–447) sit on one sideline only and are not modeled.",
  sources: [
    { label: "RateYourSeats: Soldier Field sections", url: "https://www.rateyourseats.com/soldier-field/seating/sections" },
  ],
  events: [],
};
