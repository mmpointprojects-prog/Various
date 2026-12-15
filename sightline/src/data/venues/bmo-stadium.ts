import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const bmoStadium: Venue = {
  id: "bmo-stadium", name: "BMO Stadium", city: "Los Angeles", state: "CA", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 208, "rz0": 245, "rz1": 328, "n": 3, "rows": 28, "y0": 5, "rise": 1.5, "count": 35, "first": 0, "centerNum": 20.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135"]},
    upper: {"key": "upper", "name": "200 Level", "rx0": 212, "rx1": 251, "rz0": 332, "rz1": 371, "n": 3, "rows": 14, "y0": 53.5, "rise": 2.6, "count": 35, "first": 0, "centerNum": 20.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235"]},
  },
  setups: {
    end: stadiumEndSetup(["119", "120", "121", "122", "123", "124", "218", "219", "220", "221", "222", "223", "224"], stadiumFloor(),
      "Concert: the stage is modeled at one goal end (which end varies by show; check its chart). The end sections behind it are closed."),
    soccer: soccerSetup("Soccer (LAFC): the pitch runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "104", "row": 14}, {"L": "C", "sec": "132", "row": 12}, {"L": "D", "sec": "204", "row": 6}],
    soccer: [{"L": "A", "sec": "130", "row": 6}, {"L": "B", "sec": "130", "row": 20}, {"L": "C", "sec": "121", "row": 8}, {"L": "D", "sec": "212", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the pitch is placed from the published midfield sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The supporters' sections (101, 107–108, North End) are part of the 100s. Mezzanine 1–4 and field clubs are not modeled.",
  sources: [
    { label: "RateYourSeats: BMO Stadium sections", url: "https://www.rateyourseats.com/bmo-stadium/seating/sections" },
  ],
  events: [],
};
