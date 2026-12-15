import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const dignityHealthSportsPark: Venue = {
  id: "dignity-health-sports-park", name: "Dignity Health Sports Park", city: "Carson", state: "CA", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 212, "rz0": 245, "rz1": 332, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 42, "first": 0, "centerNum": 20.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 216, "rx1": 251, "rz0": 336, "rz1": 371, "n": 3, "rows": 12, "y0": 53.5, "rise": 2.6, "count": 42, "first": 0, "centerNum": 8.5, "ids": ["ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26", "ux27", "ux28", "ux29"]},
  },
  setups: {
    end: stadiumEndSetup(["118", "119", "120", "121", "122", "123", "124", "125"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (LA Galaxy): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "101", "row": 14}, {"L": "C", "sec": "134", "row": 12}, {"L": "D", "sec": "237", "row": 6}],
    soccer: [{"L": "A", "sec": "132", "row": 6}, {"L": "B", "sec": "132", "row": 20}, {"L": "C", "sec": "121", "row": 8}, {"L": "D", "sec": "226", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Platinum (110–112) and Angel City Brigade (121) are part of the 100s. The partial upper deck is drawn empty where it has no seats.",
  sources: [
    { label: "RateYourSeats: Dignity Health Sports Park sections", url: "https://www.rateyourseats.com/dignity-health-sports-park/seating/sections" },
  ],
  events: [],
};
