import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const geodisPark: Venue = {
  id: "geodis-park", name: "Geodis Park", city: "Nashville", state: "TN", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level (100s)", "rx0": 125, "rx1": 204, "rz0": 245, "rz1": 324, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 37, "first": 0, "centerNum": 26.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137"]},
    upper: {"key": "upper", "name": "Upper Level (200s)", "rx0": 208, "rx1": 251, "rz0": 328, "rz1": 371, "n": 3, "rows": 16, "y0": 53.5, "rise": 2.6, "count": 33, "first": 0, "centerNum": 25.0, "ids": ["ux1", "ux2", "ux3", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233"]},
  },
  setups: {
    end: stadiumEndSetup(["124", "125", "126", "127", "128", "129", "130", "224", "225", "226", "227", "228"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Nashville SC): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "108", "row": 14}, {"L": "C", "sec": "101", "row": 12}, {"L": "D", "sec": "210", "row": 6}],
    soccer: [{"L": "A", "sec": "136", "row": 6}, {"L": "B", "sec": "136", "row": 20}, {"L": "C", "sec": "127", "row": 8}, {"L": "D", "sec": "218", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Corner Kicks (124, 134) are part of the lower ring. Clubs and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Geodis Park sections", url: "https://www.rateyourseats.com/geodis-park/seating/sections" },
  ],
  events: [],
};
