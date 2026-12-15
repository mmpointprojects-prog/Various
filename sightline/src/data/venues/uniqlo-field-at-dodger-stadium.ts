import type { Venue } from '../../lib/types.ts';
import { baseballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const uniqloFieldAtDodgerStadium: Venue = {
  id: "uniqlo-field-at-dodger-stadium", name: "UNIQLO Field at Dodger Stadium", city: "Los Angeles", state: "CA", ceiling: 185, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "Field Level", "rx0": 250, "rx1": 281, "rz0": 260, "rz1": 291, "n": 2.4, "rows": 14, "y0": 5, "rise": 1.5, "count": 93, "first": 0, "centerNum": 72.5, "ids": ["53", "51", "49", "47", "45", "43", "41", "39", "37", "35", "33", "31", "29", "27", "25", "23", "21", "19", "17", "15", "13", "11", "9", "7", "5", "3", "1", "2", "4", "6", "8", "10", "12", "14", "16", "18", "20", "22", "24", "26", "28", "30", "32", "34", "36", "38", "40", "42", "44", "46", "48", "50", "52", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "lx18", "lx19", "lx20", "lx21", "lx22", "lx23", "lx24", "lx25", "lx26", "lx27", "lx28", "lx29", "lx30", "lx31", "lx32", "lx33", "lx34", "lx35", "lx36", "lx37", "lx38", "lx39", "lx40"]},
    middle: {"key": "middle", "name": "Loge Level", "rx0": 285, "rx1": 311, "rz0": 295, "rz1": 321, "n": 2.4, "rows": 12, "y0": 32.5, "rise": 2.0, "count": 118, "first": 0, "centerNum": 92.0, "ids": ["167", "165", "163", "161", "159", "157", "155", "153", "151", "149", "147", "145", "143", "141", "139", "137", "135", "133", "131", "129", "127", "125", "123", "121", "119", "117", "115", "113", "111", "109", "107", "105", "103", "101", "102", "104", "106", "108", "110", "112", "114", "116", "118", "120", "122", "124", "126", "128", "130", "132", "134", "136", "138", "140", "142", "144", "146", "148", "150", "152", "154", "156", "158", "160", "162", "164", "166", "168", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30", "mx31", "mx32", "mx33", "mx34", "mx35", "mx36", "mx37", "mx38", "mx39", "mx40", "mx41", "mx42", "mx43", "mx44", "mx45", "mx46", "mx47", "mx48", "mx49", "mx50"]},
    middle2: {"key": "middle", "name": "Reserve Level", "rx0": 315, "rx1": 351, "rz0": 325, "rz1": 361, "n": 2.4, "rows": 16, "y0": 62.5, "rise": 2.2, "count": 105, "first": 0, "centerNum": 82.5, "ids": ["61RS", "59RS", "57RS", "55RS", "53RS", "51RS", "49RS", "47RS", "45RS", "43RS", "41RS", "39RS", "37RS", "35RS", "33RS", "31RS", "29RS", "27RS", "25RS", "23RS", "21RS", "19RS", "17RS", "15RS", "13RS", "11RS", "9RS", "7RS", "5RS", "3RS", "1RS", "2RS", "4RS", "6RS", "8RS", "10RS", "12RS", "14RS", "16RS", "18RS", "20RS", "22RS", "24RS", "26RS", "28RS", "30RS", "32RS", "34RS", "36RS", "38RS", "40RS", "42RS", "44RS", "46RS", "48RS", "50RS", "52RS", "54RS", "56RS", "58RS", "60RS", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "m2x8", "m2x9", "m2x10", "m2x11", "m2x12", "m2x13", "m2x14", "m2x15", "m2x16", "m2x17", "m2x18", "m2x19", "m2x20", "m2x21", "m2x22", "m2x23", "m2x24", "m2x25", "m2x26", "m2x27", "m2x28", "m2x29", "m2x30", "m2x31", "m2x32", "m2x33", "m2x34", "m2x35", "m2x36", "m2x37", "m2x38", "m2x39", "m2x40", "m2x41", "m2x42", "m2x43", "m2x44"]},
    upper: {"key": "upper", "name": "Top Deck", "rx0": 355, "rx1": 396, "rz0": 365, "rz1": 406, "n": 2.4, "rows": 18, "y0": 103.5, "rise": 2.6, "count": 23, "first": 0, "centerNum": 17.5, "ids": ["13TD", "11TD", "9TD", "7TD", "5TD", "3TD", "1TD", "2TD", "4TD", "6TD", "8TD", "10TD", "12TD", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10"]},
  },
  setups: {
    end: stadiumEndSetup([], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; any outfield seats behind it are closed."),
    baseball: baseballSetup("Baseball (Dodgers): home plate is at the south end and center field to the north."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "1", "row": 14}, {"L": "C", "sec": "39", "row": 12}, {"L": "D", "sec": "1TD", "row": 6}],
    baseball: [{"L": "A", "sec": "1", "row": 6}, {"L": "B", "sec": "27", "row": 10}, {"L": "C", "sec": "47", "row": 8}, {"L": "D", "sec": "1TD", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; home plate is placed from the published behind-the-plate sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Dodger Stadium numbers sections outward from home plate: odd numbers on the third-base side, even on the first-base side. Reserve sections carry an RS suffix in the model (sold as Infield or Lower Reserve). The Dugout Club, Club suites and the outfield pavilions (301–316) are not modeled.",
  sources: [
    { label: "RateYourSeats: UNIQLO Field at Dodger Stadium sections", url: "https://www.rateyourseats.com/uniqlo-field-at-dodger-stadium/seating/sections" },
  ],
  events: [],
};
