import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const allianzField: Venue = {
  id: "allianz-field", name: "Allianz Field", city: "St. Paul", state: "MN", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level (1–37)", "rx0": 125, "rx1": 205, "rz0": 245, "rz1": 325, "n": 3, "rows": 26, "y0": 5, "rise": 1.5, "count": 37, "first": 0, "centerNum": 21.0, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37"]},
    upper: {"key": "upper", "name": "100 Level", "rx0": 209, "rx1": 251, "rz0": 329, "rz1": 371, "n": 3, "rows": 14, "y0": 50.5, "rise": 2.6, "count": 33, "first": 0, "centerNum": 18.73, "ids": ["108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"]},
  },
  setups: {
    end: stadiumEndSetup(["19", "20", "21", "22", "23", "24", "25", "124", "125", "126", "127", "128", "129"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Minnesota United): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "4", "row": 14}, {"L": "C", "sec": "33", "row": 12}, {"L": "D", "sec": "110", "row": 6}],
    soccer: [{"L": "A", "sec": "31", "row": 6}, {"L": "B", "sec": "31", "row": 20}, {"L": "C", "sec": "22", "row": 8}, {"L": "D", "sec": "118", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Field Club 1–10 and Loge 27–36 are not modeled separately. The Wonderwall supporters' end is not modeled.",
  sources: [
    { label: "RateYourSeats: Allianz Field sections", url: "https://www.rateyourseats.com/allianz-field/seating/sections" },
  ],
  events: [],
};
