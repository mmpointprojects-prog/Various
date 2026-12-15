import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const q2Stadium: Venue = {
  id: "q2-stadium", name: "Q2 Stadium", city: "Austin", state: "TX", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Main Level (100s)", "rx0": 125, "rx1": 214, "rz0": 245, "rz1": 334, "n": 3, "rows": 30, "y0": 5, "rise": 1.5, "count": 37, "first": 0, "centerNum": 21.5, "ids": ["lx1", "lx2", "lx3", "lx4", "lx5", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137"]},
    upper: {"key": "upper", "name": "Second Level (200s)", "rx0": 218, "rx1": 251, "rz0": 338, "rz1": 371, "n": 3, "rows": 12, "y0": 56.5, "rise": 2.6, "count": 27, "first": 0, "centerNum": 6.0, "ids": ["ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "228", "229", "230", "231", "232", "233", "234", "235", "236", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18"]},
  },
  setups: {
    end: stadiumEndSetup(["120", "121", "122", "123", "124", "125"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Austin FC): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "106", "row": 14}, {"L": "C", "sec": "134", "row": 12}, {"L": "D", "sec": "235", "row": 6}],
    soccer: [{"L": "A", "sec": "132", "row": 6}, {"L": "B", "sec": "132", "row": 20}, {"L": "C", "sec": "122", "row": 8}, {"L": "D", "sec": "236", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Lexus Club (109–117) is part of the main level; the general-admission supporters' end and the Austin Telco Terrace (309–317) are not modeled. The partial upper deck is drawn empty where it has no seats.",
  sources: [
    { label: "RateYourSeats: Q2 Stadium sections", url: "https://www.rateyourseats.com/q2-stadium/seating/sections" },
  ],
  events: [],
};
