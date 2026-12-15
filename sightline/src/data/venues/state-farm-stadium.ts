import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const stateFarmStadium: Venue = {
  id: "state-farm-stadium", name: "State Farm Stadium", city: "Glendale", state: "AZ", ceiling: 208, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 211, "rz0": 245, "rz1": 331, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 44, "first": 0, "centerNum": 17.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144"]},
    middle: {"key": "middle", "name": "Club Level (200s)", "rx0": 215, "rx1": 243, "rz0": 335, "rz1": 363, "n": 3, "rows": 12, "y0": 62.5, "rise": 2.2, "count": 52, "first": 0, "centerNum": 23.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "mx1", "mx2", "mx3", "mx4", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "mx5", "mx6", "mx7", "mx8"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 247, "rx1": 323, "rz0": 367, "rz1": 443, "n": 3, "rows": 30, "y0": 94.7, "rise": 2.6, "count": 55, "first": 0, "centerNum": 26.5, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453", "454", "455"]},
  },
  setups: {
    end: stadiumEndSetup(["115", "116", "117", "118", "119", "120", "121", "122", "220", "221", "222", "227", "228", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Cardinals): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "141", "row": 14}, {"L": "C", "sec": "132", "row": 12}, {"L": "D", "sec": "455", "row": 6}],
    football: [{"L": "A", "sec": "129", "row": 6}, {"L": "B", "sec": "129", "row": 20}, {"L": "C", "sec": "119", "row": 8}, {"L": "D", "sec": "414", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Casa Roja and field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: State Farm Stadium sections", url: "https://www.rateyourseats.com/state-farm-stadium/seating/sections" },
  ],
  events: [],
};
