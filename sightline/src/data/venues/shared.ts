import type { FloorSection, Setup } from '../../lib/types.ts';

// Building blocks shared by the venue files. Every arena here uses the same floor size
// (a hockey rink fits inside: ~92 x 208 ft), so stage and floor layouts can be reused.

export const STAGE_FRONT = -70; // z of the stage's front edge in end-stage setups

export const endSetup = (closed: string[], floor: FloorSection[], note: string): Setup => ({
  id: 'end', label: 'End stage', closed, floor, note,
  target: { x: 0, y: 17, z: STAGE_FRONT - 16 },
  front: { x: 0, y: 6, z: STAGE_FRONT },
});

export const hockeySetup = (note: string, priceScale = 1): Setup => ({
  id: 'hockey', label: 'Hockey', sport: 'hockey', closed: [], floor: [], note, priceScale,
  target: { x: 0, y: 2, z: 0 },
});

const COURT_FLOOR: FloorSection[] = [
  { id: 'CE', label: 'Courtside East', short: 'CS', x0: 27, x1: 33, z0: -36, z1: 36, front: 'x0', rows: 3, seated: true, courtside: true },
  { id: 'CW', label: 'Courtside West', short: 'CS', x0: -33, x1: -27, z0: -36, z1: 36, front: 'x1', rows: 3, seated: true, courtside: true },
  { id: 'BN', label: 'Baseline North', short: 'BL', x0: -22, x1: 22, z0: -60, z1: -52, front: 'z1', rows: 3, seated: true },
  { id: 'BS', label: 'Baseline South', short: 'BL', x0: -22, x1: 22, z0: 52, z1: 60, front: 'z0', rows: 3, seated: true },
];

export const basketballSetup = (note: string, names?: [string, string, string, string]): Setup => ({
  id: 'basketball', label: 'Basketball', sport: 'basketball', closed: [], note,
  floor: COURT_FLOOR.map((f, i) => ({ ...f, label: names ? names[i] : f.label })),
  target: { x: 0, y: 2, z: 0 },
});

const fsec = (n: number, x0: number, x1: number, z0: number, z1: number, rows: number): FloorSection =>
  ({ id: 'F' + n, label: 'Floor ' + n, short: 'FL ' + n, x0, x1, z0, z1, front: 'z0', rows });

const XS = [-38, -12.7, 12.7, 38];

/** Floor 1 across the front, 2-4 in the middle, 5-7 at the back (left to right facing the stage). */
export function floor7(): FloorSection[] {
  const out = [fsec(1, -38, 38, STAGE_FRONT + 4, STAGE_FRONT + 22, 8)];
  for (let c = 0; c < 3; c++) out.push(fsec(c + 2, XS[c], XS[c + 1], STAGE_FRONT + 22, 10, 20));
  for (let c = 0; c < 3; c++) out.push(fsec(c + 5, XS[c], XS[c + 1], 10, 62, 16));
  return out;
}

/** Floor 1-3 front, 4-6 middle, 7-9 back. */
export function floor9(rows: number): FloorSection[] {
  const zs = [STAGE_FRONT + 4, -16, 22, 62], out: FloorSection[] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) out.push(fsec(r * 3 + c + 1, XS[c], XS[c + 1], zs[r], zs[r + 1], rows));
  return out;
}

/** Columns: 1-3 left, 4-7 center, 8-10 right, each front to back. */
export function floor10(): FloorSection[] {
  const out: FloorSection[] = [], zA = [STAGE_FRONT + 4, -23, 22, 62], zB = [STAGE_FRONT + 4, -34, -2, 30, 62];
  for (let i = 0; i < 3; i++) out.push(fsec(i + 1, XS[0], XS[1], zA[i], zA[i + 1], 14));
  for (let i = 0; i < 4; i++) out.push(fsec(i + 4, XS[1], XS[2], zB[i], zB[i + 1], 10));
  for (let i = 0; i < 3; i++) out.push(fsec(i + 8, XS[2], XS[3], zA[i], zA[i + 1], 14));
  return out;
}

/** Section ids from a to b inclusive, wrapping past `last` back to `first`. */
export function range(a: number, b: number, first: number, last: number, prefix = '', step = 1): string[] {
  const out: string[] = [];
  for (let n = a; ; n = n === last ? first : n + step) { out.push(prefix + n); if (n === b) break; }
  return out;
}

// ---- Open-air football stadiums ----
// The field runs north-south: goal lines at z = ±150, end zones to z = ±180, sidelines at x = ±80 (units are feet).
// Concerts put the stage in the north end zone and seat the field.

export const STADIUM_STAGE_FRONT = -145;  // z of the stage's front edge (just inside the goal line)
export const STADIUM_STAGE_SCALE = 1.7;   // stadium stages are bigger than arena stages

export const stadiumEndSetup = (closed: string[], floor: FloorSection[], note: string): Setup => ({
  id: 'end', label: 'End stage', closed, floor, note,
  stageScale: STADIUM_STAGE_SCALE,
  range: { near: 40, far: 650 },
  target: { x: 0, y: 17 * STADIUM_STAGE_SCALE, z: STADIUM_STAGE_FRONT - 16 * STADIUM_STAGE_SCALE },
  front: { x: 0, y: 6 * STADIUM_STAGE_SCALE, z: STADIUM_STAGE_FRONT },
});

export const footballSetup = (note: string): Setup => ({
  id: 'football', label: 'Football', sport: 'football', closed: [], floor: [], note,
  range: { near: 60, far: 560 },
  daylight: true,
  target: { x: 0, y: 2, z: 0 },
});

/** Field-level concert floor, three blocks across and four deep from the stage: F1-F3 front, F4-F6, F7-F9, F10-F12 back. */
export function stadiumFloor(): FloorSection[] {
  const xs = [-84, -28, 28, 84], zs = [STADIUM_STAGE_FRONT + 10, -57, 21, 99, 177], out: FloorSection[] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) out.push(fsec(r * 3 + c + 1, xs[c], xs[c + 1], zs[r], zs[r + 1], 28));
  return out;
}

// ---- Soccer: a 225 x 345 ft pitch (75 x 115 yd) on the same field as football, long axis north-south. ----
export const soccerSetup = (note: string): Setup => ({
  id: 'soccer', label: 'Soccer', sport: 'soccer', closed: [], floor: [], note, priceScale: 0.6,
  range: { near: 60, far: 560 },
  daylight: true,
  target: { x: 0, y: 2, z: 0 },
});

// ---- Baseball: home plate at z = HOME_PLATE_Z (south), center field to the north, foul lines at ±45°. ----
// Ballpark rings are wider and rounder than football rings so the outfield (330 ft lines, 400 ft center) fits inside.
export const HOME_PLATE_Z = 170;
export const baseballSetup = (note: string): Setup => ({
  id: 'baseball', label: 'Baseball', sport: 'baseball', closed: [], floor: [], note,
  range: { near: 60, far: 520 },
  daylight: true,
  target: { x: 0, y: 2, z: HOME_PLATE_Z - 90 },
});
