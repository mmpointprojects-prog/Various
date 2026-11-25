import type { Venue } from '../../lib/types.ts';
import { amerant } from './amerant.ts';
import { benchmark } from './benchmark.ts';
import { chase } from './chase.ts';
import { crypto } from './crypto.ts';
import { ball } from './ball.ts';
import { tmobile } from './tmobile.ts';
import { golden1 } from './golden1.ts';
import { sap } from './sap.ts';
import { honda } from './honda.ts';
import { climate } from './climate.ts';
import { moda } from './moda.ts';
import { mortgageMatchup } from './mortgage-matchup.ts';
import { kaseya } from './kaseya.ts';
import { kia } from './kia.ts';
import { vystar } from './vystar.ts';

/** Venues in display order. Event lists are snapshots of public schedules taken 2026-11-18 (Chase Center: 2026-11-21; wave 1 West arenas: 2026-11-25). */
export const VENUES: Venue[] = [kaseya, kia, benchmark, amerant, vystar, chase, crypto, ball, tmobile, golden1, sap, honda, climate, moda, mortgageMatchup];
export const SCHEDULE_AS_OF = '2026-11-18';
