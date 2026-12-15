import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const fenwayPark: Venue = {
  id: "fenway-park", name: "Fenway Park", city: "Boston", state: "MA", ceiling: 160, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field Box", "rx0": 250, "rx1": 294, "rz0": 260, "rz1": 304, "n": 2.4, "rows": 14, "y0": 5, "rise": 1.5, "count": 139, "first": 0, "centerNum": 113.5, "ids": ["FB1", "FB2", "FB3", "FB4", "FB5", "FB6", "FB7", "FB8", "FB9", "FB10", "FB11", "FB12", "FB13", "FB14", "FB15", "FB16", "FB17", "FB18", "FB19", "FB20", "FB21", "FB22", "FB23", "FB24", "FB25", "FB26", "FB27", "FB28", "FB29", "FB30", "FB31", "FB32", "FB33", "FB34", "FB35", "FB36", "FB37", "FB38", "FB39", "FB40", "FB41", "FB42", "FB43", "FB44", "FB45", "FB46", "FB47", "FB48", "FB49", "FB50", "FB51", "FB52", "FB53", "FB54", "FB55", "FB56", "FB57", "FB58", "FB59", "FB60", "FB61", "FB62", "FB63", "FB64", "FB65", "FB66", "FB67", "FB68", "FB69", "FB70", "FB71", "FB72", "FB73", "FB74", "FB75", "FB76", "FB77", "FB78", "FB79", "FB80", "FB81", "FB82", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30", "lx31", "lx32", "lx33", "lx34", "lx35", "lx36", "lx37", "lx38", "lx39", "lx40", "lx41", "lx42", "lx43", "lx44", "lx45", "lx46", "lx47", "lx48", "lx49", "lx50", "lx51", "lx52", "lx53", "lx54", "lx55", "lx56", "lx57"]},
    middle: {"key": "middle", "name": "Loge Box", "rx0": 298, "rx1": 349, "rz0": 308, "rz1": 359, "n": 2.4, "rows": 16, "y0": 32.5, "rise": 2.2, "count": 119, "first": 0, "centerNum": 97.17, "ids": ["RFB87", "RFB88", "RFB89", "RFB90", "RFB91", "RFB92", "RFB93", "RFB94", "RFB95", "RFB96", "RFB97", "LB98", "LB99", "LB100", "LB101", "LB102", "LB103", "LB104", "LB105", "LB106", "LB107", "LB108", "LB109", "LB110", "LB111", "LB112", "LB113", "LB114", "LB115", "LB116", "LB117", "LB118", "LB119", "LB120", "LB121", "LB122", "LB123", "LB124", "LB125", "LB126", "LB127", "LB128", "LB129", "LB130", "LB131", "LB132", "LB133", "LB134", "LB135", "LB136", "LB137", "LB138", "LB139", "LB140", "LB141", "LB142", "LB143", "LB144", "LB145", "LB146", "LB147", "LB148", "LB149", "LB150", "LB151", "LB152", "LB153", "LB154", "LB155", "LB156", "LB157", "LB158", "LB159", "LB160", "LB161", "LB162", "LB163", "LB164", "LB165", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30", "mx31", "mx32", "mx33", "mx34", "mx35", "mx36", "mx37", "mx38", "mx39", "mx40"]},
    upper: {"key": "upper", "name": "Grandstand", "rx0": 353, "rx1": 397, "rz0": 363, "rz1": 407, "n": 2.4, "rows": 14, "y0": 73.5, "rise": 2.6, "count": 57, "first": 0, "centerNum": 46.54, "ids": ["GS1", "GS2", "GS3", "GS4", "GS5", "GS6", "GS7", "GS8", "GS9", "GS10", "GS11", "GS12", "GS13", "GS14", "GS15", "GS16", "GS17", "GS18", "GS19", "GS20", "GS21", "GS22", "GS23", "GS24", "GS25", "GS26", "GS27", "GS28", "GS29", "GS30", "GS31", "GS32", "GS33", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11", "ux12", "ux13", "ux14", "ux15", "ux16", "ux17", "ux18", "ux19", "ux20", "ux21", "ux22", "ux23", "ux24"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Red Sox): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "FB45", "row": 14}, {"L": "C", "sec": "FB17", "row": 12}, {"L": "D", "sec": "GS19", "row": 6}],
    baseball: [{"L": "A", "sec": "FB45", "row": 6}, {"L": "B", "sec": "FB26", "row": 10}, {"L": "C", "sec": "FB10", "row": 8}, {"L": "D", "sec": "GS19", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Bleachers, Monster Seats, Pavilion and Roof Box seats and the clubs are not modeled. Loge and Grandstand positions are aligned by angle.",
  sources: [
    { label: "RateYourSeats: Fenway Park sections", url: "https://www.rateyourseats.com/fenway-park/seating/sections" },
  ],
  events: [],
};
