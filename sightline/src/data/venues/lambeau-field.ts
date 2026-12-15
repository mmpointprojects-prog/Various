import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const lambeauField: Venue = {
  id: "lambeau-field", name: "Lambeau Field", city: "Green Bay", state: "WI", ceiling: 163, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level (bowl)", "rx0": 125, "rx1": 274, "rz0": 245, "rz1": 394, "n": 3, "rows": 50, "y0": 5, "rise": 1.5, "count": 39, "first": 0, "centerNum": 29.0, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 278, "rx1": 323, "rz0": 398, "rz1": 443, "n": 3, "rows": 16, "y0": 86.5, "rise": 2.6, "count": 37, "first": 0, "centerNum": 27.51, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "310", "312", "314", "316", "318", "320", "322", "324", "326", "328", "330", "332", "334", "336", "338", "340", "342", "344", "345", "346", "347", "348", "349", "350", "351", "352", "353", "354"]},
  },
  setups: {
    end: stadiumEndSetup(["126", "127", "128", "129", "130", "131", "132", "342", "344", "345", "346", "347", "348"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Packers): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "109", "row": 14}, {"L": "C", "sec": "102", "row": 12}, {"L": "D", "sec": "310", "row": 6}],
    football: [{"L": "A", "sec": "100", "row": 6}, {"L": "B", "sec": "100", "row": 20}, {"L": "C", "sec": "129", "row": 8}, {"L": "D", "sec": "328", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 300 Level uses even numbers only between 310 and 344, as sold. The 400s, indoor clubs (470–492, 670–694) and the 600s/700s are not modeled.",
  sources: [
    { label: "RateYourSeats: Lambeau Field sections", url: "https://www.rateyourseats.com/lambeau-field/seating/sections" },
  ],
  events: [],
};
