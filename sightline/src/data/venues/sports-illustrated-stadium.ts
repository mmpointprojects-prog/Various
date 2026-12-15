import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const sportsIllustratedStadium: Venue = {
  id: "sports-illustrated-stadium", name: "Sports Illustrated Stadium", city: "Harrison", state: "NJ", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 208, "rz0": 245, "rz1": 328, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 33, "first": 0, "centerNum": 17.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 212, "rx1": 251, "rz0": 332, "rz1": 371, "n": 3, "rows": 14, "y0": 53.5, "rise": 2.6, "count": 33, "first": 0, "centerNum": 16.0, "ids": ["201", "202", "203", "204", "205", "206", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233"]},
  },
  setups: {
    end: stadiumEndSetup(["116", "117", "118", "119", "120", "215", "216", "217", "218", "219"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Red Bulls): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "102", "row": 14}, {"L": "C", "sec": "128", "row": 12}, {"L": "D", "sec": "233", "row": 6}],
    soccer: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "126", "row": 20}, {"L": "C", "sec": "118", "row": 8}, {"L": "D", "sec": "206", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. 109 and 110 (sold as B and M halves) are drawn as single sections. The 207–212 suites at midfield are drawn empty; field seats (124F–128F) are not modeled.",
  sources: [
    { label: "RateYourSeats: Sports Illustrated Stadium sections", url: "https://www.rateyourseats.com/sports-illustrated-stadium/seating/sections" },
  ],
  events: [],
};
