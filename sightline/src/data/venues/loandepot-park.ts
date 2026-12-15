import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const loandepotPark: Venue = {
  id: "loandepot-park", name: "loanDepot park", city: "Miami", state: "FL", ceiling: 176, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Lower Level", "rx0": 250, "rx1": 319, "rz0": 260, "rz1": 329, "n": 2.4, "rows": 30, "y0": 5, "rise": 1.5, "count": 74, "first": 0, "centerNum": 56.0, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "134", "135", "136", "137", "138", "139", "140", "141", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26"]},
    middle: {"key": "middle", "name": "Mezzanine (200s)", "rx0": 323, "rx1": 343, "rz0": 333, "rz1": 353, "n": 2.4, "rows": 10, "y0": 56.5, "rise": 2.2, "count": 44, "first": 0, "centerNum": 33.3, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23"]},
    upper: {"key": "upper", "name": "Upper Level (300s)", "rx0": 347, "rx1": 396, "rz0": 357, "rz1": 406, "n": 2.4, "rows": 22, "y0": 84.3, "rise": 2.6, "count": 46, "first": 0, "centerNum": 34.81, "ids": ["302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20"]},
  },
  setups: {
    end: stadiumEndSetup(["134", "135", "136", "137", "138", "139"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Marlins): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "20", "row": 14}, {"L": "C", "sec": "5", "row": 12}, {"L": "D", "sec": "314", "row": 6}],
    baseball: [{"L": "A", "sec": "20", "row": 6}, {"L": "B", "sec": "10", "row": 10}, {"L": "C", "sec": "1", "row": 8}, {"L": "D", "sec": "314", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed at the middle of the infield sections (estimate). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Mezzanine 212–218 (behind home plate) are suites and drawn empty. The Dugout Club (FL1–FL11) is not modeled.",
  sources: [
    { label: "RateYourSeats: loanDepot park sections", url: "https://www.rateyourseats.com/loandepot-park/seating/sections" },
  ],
  events: [],
};
