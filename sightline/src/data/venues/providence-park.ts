import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const providencePark: Venue = {
  id: "providence-park", name: "Providence Park", city: "Portland", state: "OR", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level", "rx0": 125, "rx1": 208, "rz0": 245, "rz1": 328, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 32, "first": 0, "centerNum": 2.0, "ids": ["92", "93", "94", "95", "96", "97", "98", "99", "lx1", "101", "102", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123"]},
    upper: {"key": "upper", "name": "Upper Level (200s)", "rx0": 212, "rx1": 251, "rz0": 332, "rz1": 371, "n": 3, "rows": 14, "y0": 53.5, "rise": 2.6, "count": 22, "first": 0, "centerNum": 20.5, "ids": ["202", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "209", "210", "211", "ux7", "ux8", "ux9", "215", "216", "217", "218", "219", "220", "221", "222", "223"]},
  },
  setups: {
    end: stadiumEndSetup(["92", "93", "94", "95", "96", "202", "221", "222", "223"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (Timbers): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "110", "row": 14}, {"L": "C", "sec": "102", "row": 12}, {"L": "D", "sec": "210", "row": 6}],
    soccer: [{"L": "A", "sec": "102", "row": 6}, {"L": "B", "sec": "102", "row": 20}, {"L": "C", "sec": "94", "row": 8}, {"L": "D", "sec": "217", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The Timbers Army end (100, 103–108) and the upper gaps are drawn empty. East Terrace/Vista, Tanner Ridge, Club and Loge are not modeled.",
  sources: [
    { label: "RateYourSeats: Providence Park sections", url: "https://www.rateyourseats.com/providence-park/seating/sections" },
  ],
  events: [],
};
