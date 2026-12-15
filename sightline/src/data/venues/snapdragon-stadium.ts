import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const snapdragonStadium: Venue = {
  id: "snapdragon-stadium", name: "Snapdragon Stadium", city: "San Diego", state: "CA", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 208, "rz0": 245, "rz1": 328, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 41, "first": 0, "centerNum": 17.0, "ids": ["101", "102", "103", "104", "105", "106", "lx1", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "133", "134", "135", "136", "137", "138", "139", "140", "141"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 212, "rx1": 251, "rz0": 332, "rz1": 371, "n": 3, "rows": 14, "y0": 53.5, "rise": 2.6, "count": 37, "first": 0, "centerNum": 14.0, "ids": ["202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "235", "236", "237", "238"]},
  },
  setups: {
    end: stadiumEndSetup(["115", "116", "117", "118", "119", "120", "121"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (San Diego FC): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "139", "row": 14}, {"L": "C", "sec": "133", "row": 12}, {"L": "D", "sec": "236", "row": 6}],
    soccer: [{"L": "A", "sec": "133", "row": 6}, {"L": "B", "sec": "133", "row": 20}, {"L": "C", "sec": "118", "row": 8}, {"L": "D", "sec": "207", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. 124–132 (suites) are drawn empty. Terrace 134–135 and the 300s (323–334) are not modeled. The partial upper deck is drawn empty where it has no seats.",
  sources: [
    { label: "RateYourSeats: Snapdragon Stadium sections", url: "https://www.rateyourseats.com/snapdragon-stadium/seating/sections" },
  ],
  events: [],
};
