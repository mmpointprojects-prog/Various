import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const comericaPark: Venue = {
  id: "comerica-park", name: "Comerica Park", city: "Detroit", state: "MI", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 250, "rx1": 333, "rz0": 260, "rz1": 343, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 81, "first": 0, "centerNum": 65.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30"]},
    upper: {"key": "upper", "name": "Upper 300s", "rx0": 337, "rx1": 396, "rz0": 347, "rz1": 406, "n": 2.4, "rows": 22, "y0": 56.5, "rise": 2.6, "count": 52, "first": 0, "centerNum": 42.05, "ids": ["321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24", "ux25", "ux26"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Tigers): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "126", "row": 14}, {"L": "C", "sec": "110", "row": 12}, {"L": "D", "sec": "337", "row": 6}],
    baseball: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "115", "row": 10}, {"L": "C", "sec": "106", "row": 8}, {"L": "D", "sec": "337", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed at the middle of the infield sections (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Priority Club 1–5 (behind home plate), Tiger Den, Terrace, the 200s (210–219) and field boxes are not modeled.",
  sources: [
    { label: "RateYourSeats: Comerica Park sections", url: "https://www.rateyourseats.com/comerica-park/seating/sections" },
  ],
  events: [],
};
