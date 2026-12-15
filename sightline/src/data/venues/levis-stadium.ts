import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const levisStadium: Venue = {
  id: "levis-stadium", name: "Levi's Stadium", city: "Santa Clara", state: "CA", ceiling: 199, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 219, "rz0": 245, "rz1": 339, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 46, "first": 0, "centerNum": 2.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146"]},
    middle: {"key": "middle", "name": "Mezzanine (200s)", "rx0": 223, "rx1": 257, "rz0": 343, "rz1": 377, "n": 3, "rows": 14, "y0": 65.5, "rise": 2.2, "count": 46, "first": 0, "centerNum": 3.5, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246"]},
    upper: {"key": "upper", "name": "Upper (300s and 400s)", "rx0": 261, "rx1": 323, "rz0": 381, "rz1": 443, "n": 3, "rows": 24, "y0": 102.1, "rise": 2.6, "count": 50, "first": 0, "centerNum": 2.72, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "105", "106", "107", "146", "201", "202", "203", "204", "205", "206", "207", "208", "301", "302", "303", "304", "305", "306", "307", "308", "422"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (49ers): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "127", "row": 14}, {"L": "C", "sec": "117", "row": 12}, {"L": "D", "sec": "401", "row": 6}],
    football: [{"L": "A", "sec": "115", "row": 6}, {"L": "B", "sec": "115", "row": 20}, {"L": "C", "sec": "103", "row": 8}, {"L": "D", "sec": "413", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club sections (113–117, 501 Club 212–220, Graton Club 232–246) are part of their rings. The 300s and 400s are drawn as one upper ring; their exact split around the bowl is an estimate.",
  sources: [
    { label: "RateYourSeats: Levi's Stadium sections", url: "https://www.rateyourseats.com/levis-stadium/seating/sections" },
  ],
  events: [],
};
