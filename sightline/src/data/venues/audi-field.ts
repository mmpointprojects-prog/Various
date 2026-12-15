import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const audiField: Venue = {
  id: "audi-field", name: "Audi Field", city: "Washington", state: "DC", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level (100s)", "rx0": 125, "rx1": 212, "rz0": 245, "rz1": 332, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 38, "first": 0, "centerNum": 15.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138"]},
    upper: {"key": "upper", "name": "Upper Level (200s)", "rx0": 216, "rx1": 251, "rz0": 336, "rz1": 371, "n": 3, "rows": 12, "y0": 53.5, "rise": 2.6, "count": 38, "first": 0, "centerNum": 27.5, "ids": ["ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28"]},
  },
  setups: {
    end: stadiumEndSetup(["114", "115", "116", "117", "118", "119"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (D.C. United): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "135", "row": 14}, {"L": "C", "sec": "128", "row": 12}, {"L": "D", "sec": "201", "row": 6}],
    soccer: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "126", "row": 20}, {"L": "C", "sec": "117", "row": 8}, {"L": "D", "sec": "205", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Which sideline the 200s sit on is an estimate. Field and Events DC clubs and loge boxes are not modeled. The partial upper deck is drawn empty where it has no seats.",
  sources: [
    { label: "RateYourSeats: Audi Field sections", url: "https://www.rateyourseats.com/audi-field/seating/sections" },
  ],
  events: [],
};
