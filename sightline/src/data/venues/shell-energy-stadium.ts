import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const shellEnergyStadium: Venue = {
  id: "shell-energy-stadium", name: "Shell Energy Stadium", city: "Houston", state: "TX", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 204, "rz0": 245, "rz1": 324, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 38, "first": 0, "centerNum": 14.0, "ids": ["102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 208, "rx1": 251, "rz0": 328, "rz1": 371, "n": 3, "rows": 16, "y0": 53.5, "rise": 2.6, "count": 40, "first": 0, "centerNum": 15.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240"]},
  },
  setups: {
    end: stadiumEndSetup(["113", "114", "115", "116", "117", "118", "119", "213", "214", "215", "216", "217", "218", "219"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Dynamo): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "135", "row": 14}, {"L": "C", "sec": "127", "row": 12}, {"L": "D", "sec": "236", "row": 6}],
    soccer: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "126", "row": 20}, {"L": "C", "sec": "116", "row": 8}, {"L": "D", "sec": "206", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the club sections (105–107, 125–127) and 206 at midfield. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club Seats (105–107) and Regions Bank Club (125–127) are part of the 100s. The supporters' GA areas are not modeled.",
  sources: [
    { label: "RateYourSeats: Shell Energy Stadium sections", url: "https://www.rateyourseats.com/shell-energy-stadium/seating/sections" },
  ],
  events: [],
};
