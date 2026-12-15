import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const nuStadium: Venue = {
  id: "nu-stadium", name: "Nu Stadium", city: "Miami", state: "FL", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level", "rx0": 125, "rx1": 204, "rz0": 245, "rz1": 324, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 49, "first": 0, "centerNum": 31.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149"]},
    upper: {"key": "upper", "name": "Upper Level", "rx0": 208, "rx1": 251, "rz0": 328, "rz1": 371, "n": 3, "rows": 16, "y0": 53.5, "rise": 2.6, "count": 39, "first": 0, "centerNum": 24.67, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239"]},
  },
  setups: {
    end: stadiumEndSetup(["128", "129", "130", "131", "132", "133", "134", "135", "136", "223", "224", "225", "226", "227", "228", "229"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Inter Miami): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "108", "row": 14}, {"L": "C", "sec": "147", "row": 12}, {"L": "D", "sec": "206", "row": 6}],
    soccer: [{"L": "A", "sec": "144", "row": 6}, {"L": "B", "sec": "144", "row": 20}, {"L": "C", "sec": "132", "row": 8}, {"L": "D", "sec": "216", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the Hyundai Club (118–122), assumed to be at midfield (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. American Lounge Club and loge boxes (140–149) are part of the lower ring.",
  sources: [
    { label: "RateYourSeats: Nu Stadium sections", url: "https://www.rateyourseats.com/nu-stadium/seating/sections" },
  ],
  events: [],
};
