import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const subaruPark: Venue = {
  id: "subaru-park", name: "Subaru Park", city: "Chester", state: "PA", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field Level (1–40)", "rx0": 125, "rx1": 159, "rz0": 245, "rz1": 279, "n": 3, "rows": 10, "y0": 5, "rise": 1.5, "count": 40, "first": 0, "centerNum": 36.0, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40"]},
    upper: {"key": "upper", "name": "100 Level", "rx0": 163, "rx1": 251, "rz0": 283, "rz1": 371, "n": 3, "rows": 24, "y0": 26.5, "rise": 2.6, "count": 40, "first": 0, "centerNum": 36.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"]},
  },
  setups: {
    end: stadiumEndSetup(["34", "35", "36", "37", "38", "39", "40", "134", "135", "136", "137", "138", "139", "140"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Philadelphia Union): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "17", "row": 10}, {"L": "C", "sec": "9", "row": 10}, {"L": "D", "sec": "117", "row": 6}],
    soccer: [{"L": "A", "sec": "7", "row": 6}, {"L": "B", "sec": "7", "row": 10}, {"L": "C", "sec": "37", "row": 8}, {"L": "D", "sec": "127", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Field-level sections 22–32 are the East Side Field Seats. The 300s (suites and Seaport Deck) are not modeled.",
  sources: [
    { label: "RateYourSeats: Subaru Park sections", url: "https://www.rateyourseats.com/subaru-park/seating/sections" },
  ],
  events: [],
};
