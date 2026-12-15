import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const gilletteStadium: Venue = {
  id: "gillette-stadium", name: "Gillette Stadium", city: "Foxborough", state: "MA", ceiling: 198, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 216, "rz0": 245, "rz1": 336, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 43, "first": 0, "centerNum": 19.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143"]},
    middle: {"key": "middle", "name": "200s and Cross Insurance Club", "rx0": 220, "rx1": 244, "rz0": 340, "rz1": 364, "n": 3, "rows": 10, "y0": 62.5, "rise": 2.2, "count": 44, "first": 0, "centerNum": 19.0, "ids": ["201", "202", "203", "204", "205", "CL6", "CL7", "CL8", "CL9", "CL10", "CL11", "CL12", "CL13", "214", "215", "216", "217", "218", "mx1", "mx2", "mx3", "mx4", "223", "224", "225", "226", "227", "CL28", "CL29", "CL30", "CL31", "CL32", "CL33", "CL34", "CL35", "236", "237", "238", "239", "240", "mx5", "mx6", "mx7", "mx8"]},
    upper: {"key": "upper", "name": "300 Level", "rx0": 248, "rx1": 323, "rz0": 368, "rz1": 443, "n": 3, "rows": 28, "y0": 90.3, "rise": 2.6, "count": 40, "first": 0, "centerNum": 19.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340"]},
  },
  setups: {
    end: stadiumEndSetup(["117", "118", "119", "120", "121", "122", "123", "217", "218", "223", "317", "318", "319", "320", "321", "322", "323"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Patriots, Revolution): the field runs north to south."),
    soccer: soccerSetup("Soccer (Patriots, Revolution): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "141", "row": 14}, {"L": "C", "sec": "133", "row": 12}, {"L": "D", "sec": "340", "row": 6}],
    football: [{"L": "A", "sec": "131", "row": 6}, {"L": "B", "sec": "131", "row": 20}, {"L": "C", "sec": "120", "row": 8}, {"L": "D", "sec": "310", "row": 8}],
    soccer: [{"L": "A", "sec": "131", "row": 6}, {"L": "B", "sec": "131", "row": 20}, {"L": "C", "sec": "120", "row": 8}, {"L": "D", "sec": "310", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Cross Insurance Club (CL6–CL13, CL28–CL35) sits on the sidelines of the 200s ring. Field sections and The Fort are not modeled.",
  sources: [
    { label: "RateYourSeats: Gillette Stadium sections", url: "https://www.rateyourseats.com/gillette-stadium/seating/sections" },
  ],
  events: [],
};
