import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const mercedesBenzStadium: Venue = {
  id: "mercedes-benz-stadium", name: "Mercedes-Benz Stadium", city: "Atlanta", state: "GA", ceiling: 212, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 209, "rz0": 245, "rz1": 329, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 36, "first": 0, "centerNum": 18.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 213, "rx1": 245, "rz0": 333, "rz1": 365, "n": 3, "rows": 14, "y0": 62.5, "rise": 2.2, "count": 47, "first": 0, "centerNum": 23.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 249, "rx1": 323, "rz0": 369, "rz1": 443, "n": 3, "rows": 30, "y0": 99.1, "rise": 2.6, "count": 50, "first": 0, "centerNum": 25.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350"]},
  },
  setups: {
    end: stadiumEndSetup(["116", "117", "118", "119", "120", "121", "122", "220", "221", "222", "223", "224", "225", "226", "227", "228", "322", "323", "324", "325", "326", "327", "328", "329", "330"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Falcons, Atlanta United): the field runs north to south."),
    soccer: soccerSetup("Soccer (Falcons, Atlanta United): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "101", "row": 14}, {"L": "C", "sec": "130", "row": 12}, {"L": "D", "sec": "301", "row": 6}],
    football: [{"L": "A", "sec": "128", "row": 6}, {"L": "B", "sec": "128", "row": 20}, {"L": "C", "sec": "119", "row": 8}, {"L": "D", "sec": "313", "row": 8}],
    soccer: [{"L": "A", "sec": "128", "row": 6}, {"L": "B", "sec": "128", "row": 20}, {"L": "C", "sec": "119", "row": 8}, {"L": "D", "sec": "313", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Clubs 108–112, 126–130, 210–212 and 236–238 are part of their rings. Field sections A–K are not modeled.",
  sources: [
    { label: "RateYourSeats: Mercedes-Benz Stadium sections", url: "https://www.rateyourseats.com/mercedes-benz-stadium/seating/sections" },
  ],
  events: [],
};
