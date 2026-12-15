import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const northwellAtJonesBeachTheater: Venue = {
  id: "northwell-at-jones-beach-theater", name: "Northwell at Jones Beach Theater", city: "Wantagh", state: "NY", ceiling: 87, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "Orchestra (A–H)", "rx0": 80, "rx1": 118, "rz0": 80, "rz1": 118, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 16, "first": 0, "centerNum": 11.5, "ids": ["A", "B", "C", "D", "E", "F", "G", "H", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8"]},
    middle: {"key": "middle", "name": "Stadium 1 (101–107)", "rx0": 122, "rx1": 150, "rz0": 122, "rz1": 150, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 14, "first": 0, "centerNum": 10.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "mex1", "mex2", "mex3", "mex4", "mex5", "mex6", "mex7"]},
    middle2: {"key": "middle", "name": "Stadium 2 (201–207)", "rx0": 154, "rx1": 175, "rz0": 154, "rz1": 175, "n": 2, "rows": 12, "y0": 48.6, "rise": 1.2, "count": 14, "first": 0, "centerNum": 10.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7"]},
    upper: {"key": "upper", "name": "Mezzanine (301–311)", "rx0": 179, "rx1": 200, "rz0": 179, "rz1": 200, "n": 2, "rows": 10, "y0": 64.8, "rise": 1.2, "count": 22, "first": 0, "centerNum": 16.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "mex1", "mex2", "mex3", "mex4", "mex5", "mex6", "mex7", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7", "ux8", "ux9", "ux10", "ux11"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "E", "row": 10}, {"L": "C", "sec": "A", "row": 8}, {"L": "D", "sec": "306", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. All-seated amphitheater with no lawn. Boxes 1–78 and the suite level are not modeled.",
  sources: [
    { label: "A View From My Seat: Northwell at Jones Beach Theater sections", url: "https://aviewfrommyseat.com/venue/Jones+Beach+Theater/sections/" },
  ],
  events: [],
};
