'use client';

import { isFiller, rad, ringPt, seatPos, secTitle } from '@/lib/geometry.ts';
import type { Level, Pick, PickLetter, Section, Setup, Venue } from '@/lib/types.ts';
import { PICK_COLOR } from './colors.ts';

function sectorPath(L: Level, a0: number, a1: number) {
  const pts: [number, number][] = [], n = 10;
  for (let i = 0; i <= n; i++) pts.push(ringPt(L, 0, rad(a0 + ((a1 - a0) * i) / n)));
  for (let i = n; i >= 0; i--) pts.push(ringPt(L, 1, rad(a0 + ((a1 - a0) * i) / n)));
  return 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z';
}
function outline(L: Level, f: number, scale = 1) {
  const pts: string[] = [];
  for (let i = 0; i < 96; i++) { const p = ringPt(L, f, (i / 96) * Math.PI * 2); pts.push((p[0] * scale).toFixed(1) + ' ' + (p[1] * scale).toFixed(1)); }
  return 'M' + pts.join(' L') + 'Z';
}

interface Props {
  venue: Venue;
  setup: Setup;
  sections: Section[];
  picks: Pick[];
  onToggle: (id: string) => void;
}

export function SeatMap({ venue, setup, sections, picks, onToggle }: Props) {
  const U = venue.levels.upper, Lw = venue.levels.lower;
  const w = U.rx1 + 12, h = U.rz1 + 12;
  const ms = Math.max(1, w / 185); // labels, strokes and pins grow with the size of the venue
  const picked = new Map<string, PickLetter>(picks.map((p) => [p.sec, p.L]));
  const shell = { ...U, rx1: U.rx1 + 6, rz1: U.rz1 + 6 };

  return (
    <svg id="map" viewBox={`${-w} ${-h} ${2 * w} ${2 * h}`} style={{ ['--ms' as string]: ms.toFixed(2) }} role="group" aria-label="Seating map. The stage end is at the top.">
      <defs>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" className="hatch-bg" />
          <line x1="0" y1="0" x2="0" y2="5" className="hatch-line" />
        </pattern>
      </defs>
      <path d={outline(shell, 1)} className="shell" />
      <path d={outline(Lw, 0)} className="floor-bg" />
      {sections.map((s) => {
        if (s.kind !== 'floor' && isFiller(s.id)) return null; // no seats there: leave the map blank
        const L = picked.get(s.id);
        const d = s.kind === 'floor' ? `M${s.x0} ${s.z0} H${s.x1} V${s.z1} H${s.x0} Z` : sectorPath(s.level, s.a0, s.a1);
        const name = secTitle(s) + (s.blocked ? ', closed for this setup' : L ? `, selected as seat ${L}` : '');
        return (
          <path
            key={s.id}
            d={d}
            className={`sec ${s.kind}${s.blocked ? ' blocked' : ''}${L ? ' picked' : ''}`}
            style={L ? { stroke: PICK_COLOR[L] } : undefined}
            tabIndex={s.blocked ? undefined : 0}
            role="button"
            aria-disabled={s.blocked || undefined}
            aria-label={name}
            onClick={() => onToggle(s.id)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggle(s.id); } }}
          >
            <title>{name}</title>
          </path>
        );
      })}
      {sections.map((s) => {
        let lx: number, ly: number;
        if (s.kind === 'floor') { lx = (s.x0 + s.x1) / 2; ly = (s.z0 + s.z1) / 2; }
        else { const p = ringPt(s.level, picked.has(s.id) ? 0.14 : 0.5, rad(s.c)); lx = p[0]; ly = p[1]; }
        if (s.kind !== 'floor' && isFiller(s.id)) return null;
        return <text key={'l' + s.id} x={lx.toFixed(1)} y={ly.toFixed(1)} className={`lbl${s.blocked ? ' dim' : ''}`}>{s.kind === 'floor' ? s.short : s.id}</text>;
      })}
      <Surface setup={setup} lower={Lw} />
      {picks.map((p) => {
        const sec = sections.find((s) => s.id === p.sec);
        if (!sec) return null;
        const sp = seatPos(sec, p.row);
        return (
          <g key={'pin' + p.L} className="pin" pointerEvents="none">
            <circle cx={sp.x.toFixed(1)} cy={sp.z.toFixed(1)} r={(6 * ms).toFixed(1)} fill={PICK_COLOR[p.L]} />
            <text x={sp.x.toFixed(1)} y={(sp.z + 0.3).toFixed(1)}>{p.L}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Surface({ setup, lower }: { setup: Setup; lower: Level }) {
  if (setup.sport === 'hockey') {
    return (
      <g pointerEvents="none">
        <path d={outline(lower, 0, 0.97)} style={{ fill: 'var(--ice)', stroke: 'var(--court-line)', strokeWidth: 0.6 }} />
        <line x1="-44" x2="44" y1="0" y2="0" style={{ stroke: 'var(--ice-line)', strokeWidth: 1.2 }} />
        <line x1="-45" x2="45" y1="-25" y2="-25" style={{ stroke: '#1f4fae', strokeWidth: 1.2 }} />
        <line x1="-45" x2="45" y1="25" y2="25" style={{ stroke: '#1f4fae', strokeWidth: 1.2 }} />
        <circle r="15" fill="none" style={{ stroke: '#1f4fae', strokeWidth: 0.8 }} />
        <text x="0" y="-60" className="lbl">ICE</text>
      </g>
    );
  }
  if (setup.sport === 'soccer') {
    // 225 x 345 ft pitch, goals at z = ±172.5.
    return (
      <g pointerEvents="none">
        <rect x="-112.5" y="-172.5" width="225" height="345" className="field" />
        <line x1="-112.5" x2="112.5" y1="0" y2="0" className="field-l major" />
        <circle r="30" fill="none" className="field-l" />
        <rect x="-66" y="-172.5" width="132" height="54" fill="none" className="field-l" />
        <rect x="-66" y="118.5" width="132" height="54" fill="none" className="field-l" />
        <text x="0" y="-80" className="lbl field-t">PITCH</text>
      </g>
    );
  }
  if (setup.sport === 'baseball') {
    // Home plate at z = 170; fence 330 ft down the lines, 400 ft to center.
    const H = 170, pts: string[] = ['0,' + H];
    for (let i = 0; i <= 24; i++) { const a = -Math.PI / 4 + (i / 24) * (Math.PI / 2), r = 330 + 70 * Math.cos(a * 2); pts.push(`${(Math.sin(a) * r).toFixed(1)},${(H - Math.cos(a) * r).toFixed(1)}`); }
    return (
      <g pointerEvents="none">
        <polygon points={pts.join(' ')} className="field" />
        <polygon points={`0,${H} 63.6,${H - 63.6} 0,${H - 127.3} -63.6,${H - 63.6}`} fill="none" className="field-l major" />
        <text x="0" y={H - 230} className="lbl field-t">FIELD</text>
      </g>
    );
  }
  if (setup.sport === 'football') {
    // 160 x 360 ft field: goal lines at z = ±150, a line every 5 yards (15 ft), end zones to ±180.
    return (
      <g pointerEvents="none">
        <rect x="-80" y="-180" width="160" height="360" className="field" />
        <rect x="-80" y="-180" width="160" height="30" className="ez ez-a" />
        <rect x="-80" y="150" width="160" height="30" className="ez ez-b" />
        {Array.from({ length: 21 }, (_, i) => -150 + i * 15).map((z) => (
          <line key={z} x1="-80" x2="80" y1={z} y2={z} className={'field-l' + (z % 30 === 0 ? ' major' : '')} />
        ))}
        <text x="0" y="0" className="lbl field-t">FIELD</text>
      </g>
    );
  }
  if (setup.sport === 'basketball') {
    return (
      <g pointerEvents="none">
        <rect x="-25" y="-47" width="50" height="94" className="court" />
        <line x1="-25" x2="25" y1="0" y2="0" className="court-l" />
        <circle r="6" className="court-l" />
        <rect x="-8" y="-47" width="16" height="19" className="court-l" />
        <rect x="-8" y="28" width="16" height="19" className="court-l" />
      </g>
    );
  }
  const F = setup.front?.z ?? -70, k = setup.stageScale ?? 1;
  return (
    <g pointerEvents="none">
      <rect x={-28 * k} y={F - 26 * k} width={56 * k} height={26 * k} rx="2" className="stage" />
      <text x="0" y={F - 13 * k} className="stage-t">STAGE</text>
    </g>
  );
}
