import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// 100 Level 100–131 / 300 Level 300–331
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const foodCityCenter: Venue = {
  id: "food-city-center", name: "Food City Center at Thompson-Boling Arena", city: "Knoxville", state: "TN", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 32, first: 0, centerNum: 13, ids: ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131"] },
    upper: { key: "upper", name: "300 Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 32, first: 0, centerNum: 13.0, ids: ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331"] },
  },
  setups: {
    end: endSetup(["111", "112", "113", "114", "115", "311", "312", "313", "314", "315"], floor9(14),
      "End stage: the stage is placed at the 113 end (estimated). 105 and 121 are the basketball midcourt sections."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "129", row: 10}, {L: "C", sec: "121", row: 8}, {L: "D", sec: "329", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Ends inferred from midcourt sections 105 and 121. The partial 200 Level and the A-suffix 300 sections are not modeled. Tennessee basketball setup not added.",
  sources: [
    { label: "RateYourSeats: Food City Center at Thompson-Boling Arena sections", url: "https://www.rateyourseats.com/thompson-boling-arena/seating/sections" },
  ],
  events: [],
};
