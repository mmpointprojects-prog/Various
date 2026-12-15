import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const americaFirstField: Venue = {
  id: "america-first-field", name: "America First Field", city: "Sandy", state: "UT", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level (1–37)", "rx0": 125, "rx1": 212, "rz0": 245, "rz1": 332, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 37, "first": 0, "centerNum": 27.5, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 216, "rx1": 251, "rz0": 336, "rz1": 371, "n": 3, "rows": 12, "y0": 53.5, "rise": 2.6, "count": 37, "first": 0, "centerNum": 27.5, "ids": ["201", "202", "203", "204", "205", "206", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "233", "234", "235", "236", "237"]},
  },
  setups: {
    end: stadiumEndSetup(["26", "27", "28", "29", "30", "31"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Real Salt Lake): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "10", "row": 14}, {"L": "C", "sec": "3", "row": 12}, {"L": "D", "sec": "206", "row": 6}],
    soccer: [{"L": "A", "sec": "1", "row": 6}, {"L": "B", "sec": "1", "row": 20}, {"L": "C", "sec": "29", "row": 8}, {"L": "D", "sec": "206", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 200s sit on one sideline only. South Lower GA is not modeled. The partial upper deck is drawn empty where it has no seats.",
  sources: [
    { label: "RateYourSeats: America First Field sections", url: "https://www.rateyourseats.com/america-first-field/seating/sections" },
  ],
  events: [],
};
