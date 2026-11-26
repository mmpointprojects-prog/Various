import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7 } from './shared.ts';

// Lower 101–124, Balcony 301–332. Stage usually near 116–118; 324 is behind or beside it.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const smoothieKing: Venue = {
  id: 'smoothie-king-center', name: "Smoothie King Center", city: "New Orleans", state: 'LA', ceiling: 140,
  seatColors: [0xc2340, 0xa1d35, 0xc8102e],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 96, rz0: 104, rz1: 154, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 117 },
    upper: { key: 'upper', name: 'Balcony (300)', rx0: 112, rx1: 150, rz0: 170, rz1: 208, n: 2.8, rows: 18, y0: 56, rise: 2.4, count: 32, first: 301, centerNum: 322.5 },
  },
  setups: {
    end: endSetup(["116", "117", "118", "321", "322", "323", "324"], floor7(),
      "End stage: the stage sits near 116–118, so 116–118 and 321–324 are closed."),
    basketball: basketballSetup("Basketball (Pelicans): every section is open. 123 and 111 are center court; the balcony sideline sections are the priciest upper seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '105', row: 10 }, { L: 'C', sec: '122', row: 8 }, { L: 'D', sec: '307', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '123', row: 12 }, { L: 'C', sec: '105', row: 8 }, { L: 'D', sec: '315', row: 4 }],
  },
  modelNotes: "The Balcony stage end is inferred from the lower bowl and section 324. Loge boxes (105B–108B), the HUB Club and suites are not modeled. Balcony rows run up to 16–20; the model uses 18.",
  sources: [
    { label: "RateYourSeats: Smoothie King Center sections", url: 'https://www.rateyourseats.com/smoothie-king-center/seating/sections' },
    { label: "RateYourSeats: Smoothie King Center seating (stage near 116–118)", url: 'https://www.rateyourseats.com/smoothie-king-center/seating' },
    { label: "RateYourSeats: Section 324 (behind/side stage)", url: 'https://www.rateyourseats.com/smoothie-king-center/seating/sections/324' },
  ],
  events: [
    { id: 'skc-1202', date: '2026-12-02', time: '7:00 PM', title: "Pelicans vs. Lakers", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'skc-1205', date: '2026-12-05', time: '7:30 PM', title: "Billy Strings", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'skc-1216', date: '2026-12-16', time: '7:00 PM', title: "Pelicans vs. Knicks", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'skc-1218', date: '2026-12-18', time: '7:00 PM', title: "Pelicans vs. Kings", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'skc-1220', date: '2026-12-20', time: '6:00 PM', title: "Pelicans vs. Spurs", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'skc-1221', date: '2026-12-21', time: '7:00 PM', title: "Pelicans vs. Grizzlies", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'skc-1223', date: '2026-12-23', time: '7:00 PM', title: "Pelicans vs. Thunder", type: 'NBA', setup: 'basketball', confirmed: false },
  ],
};
