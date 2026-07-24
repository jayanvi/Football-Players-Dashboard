import React from 'react';

// ─── Field dimensions ────────────────────────────────────────────────────────
// Vertical orientation, ~2:3 aspect ratio (close to real pitch proportions)
const W = 520;
const H = 780;

// ─── Pitch measurements (all in px, derived from W/H) ───────────────────────
const PAD   = 22;          // outer border inset from container edge

// Penalty box: ~41% wide, ~17% tall
const PB_W  = Math.round(W * 0.50);
const PB_H  = Math.round(H * 0.155);
const PB_X  = (W - PB_W) / 2;

// Goal area (6-yard box): ~25% wide, ~7% tall
const GA_W  = Math.round(W * 0.27);
const GA_H  = Math.round(H * 0.072);
const GA_X  = (W - GA_W) / 2;

// Centre circle radius
const CC_R  = Math.round(H * 0.093);

// Goal width / depth
const GOAL_W = Math.round(W * 0.22);
const GOAL_D = 14;          // depth (px) outside pitch boundary

// Penalty spot distance from end line
const PS_DIST = Math.round(H * 0.108);

// Corner arc radius
const CORNER_R = 9;

// Penalty arc radius (same as centre circle by FIFA rules)
const ARC_R = CC_R;

// ─── Formation rows: y as fraction of H, ordered top → bottom ───────────────
// top = attacking end (forwards), bottom = defending end (keeper)
const ROWS = [
  { count: 2, y: 0.11 },   // Forwards
  { count: 4, y: 0.31 },   // Midfielders
  { count: 4, y: 0.57 },   // Defenders
  { count: 1, y: 0.84 },   // Goalkeeper
];

function buildSlots() {
  const slots = [];
  let num = 1;
  for (const row of ROWS) {
    const step = 1 / (row.count + 1);
    for (let i = 1; i <= row.count; i++) {
      slots.push({ x: step * i, y: row.y, num });
      num++;
    }
  }
  return slots;
}
const SLOTS = buildSlots();

// ─── Shared SVG stroke style ─────────────────────────────────────────────────
const SK = 'rgba(255,255,255,0.90)';
const SW = 1.8;

// ─── Field markings ──────────────────────────────────────────────────────────
function FieldMarkings() {
  const cx = W / 2;
  const cy = H / 2;

  // ── bottom penalty area ──
  const bPbY  = H - PAD - PB_H;          // top edge of bottom penalty box
  const bPsY  = H - PAD - PS_DIST;       // bottom penalty spot
  const bGaY  = H - PAD - GA_H;          // top edge of bottom goal area

  // ── top penalty area (mirrored) ──
  const tPbY2 = PAD + PB_H;              // bottom edge of top penalty box
  const tPsY  = PAD + PS_DIST;           // top penalty spot

  // ── penalty arc clip helpers ──
  // Arc extends INTO the field from the penalty spot, flat side = outer PB line
  // Bottom arc: flat at bPbY, curves downward (toward centre) — so arc center is at bPsY
  // The arc portion that lies OUTSIDE the penalty box is drawn using a clipPath

  return (
    <svg
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}
      viewBox={`0 0 ${W} ${H}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* clip: only the part of the arc that is OUTSIDE the bottom penalty box */}
        <clipPath id="arcClipBottom">
          <rect x={0} y={0} width={W} height={bPbY} />
        </clipPath>
        {/* clip: only the part of the arc that is OUTSIDE the top penalty box */}
        <clipPath id="arcClipTop">
          <rect x={0} y={tPbY2} width={W} height={H - tPbY2} />
        </clipPath>
      </defs>

      {/* ── Outer pitch border ── */}
      <rect x={PAD} y={PAD} width={W - PAD * 2} height={H - PAD * 2}
        fill="none" stroke={SK} strokeWidth={SW} />

      {/* ── Halfway line ── */}
      <line x1={PAD} y1={cy} x2={W - PAD} y2={cy} stroke={SK} strokeWidth={SW} />

      {/* ── Centre circle ── */}
      <circle cx={cx} cy={cy} r={CC_R} fill="none" stroke={SK} strokeWidth={SW} />

      {/* ── Centre spot ── */}
      <circle cx={cx} cy={cy} r={3.5} fill={SK} />

      {/* ══ BOTTOM HALF ══════════════════════════════════════════════════════ */}

      {/* Penalty box */}
      <rect x={PB_X} y={bPbY} width={PB_W} height={PB_H}
        fill="none" stroke={SK} strokeWidth={SW} />

      {/* Goal area (6-yard box) */}
      <rect x={GA_X} y={bGaY} width={GA_W} height={GA_H}
        fill="none" stroke={SK} strokeWidth={SW} />

      {/* Penalty spot */}
      <circle cx={cx} cy={bPsY} r={3} fill={SK} />

      {/* Penalty arc — curves toward centre, clipped outside penalty box */}
      <circle cx={cx} cy={bPsY} r={ARC_R}
        fill="none" stroke={SK} strokeWidth={SW}
        clipPath="url(#arcClipBottom)" />

      {/* Goal (outside bottom edge) */}
      <rect
        x={(W - GOAL_W) / 2} y={H - PAD}
        width={GOAL_W} height={GOAL_D}
        fill="rgba(255,255,255,0.12)" stroke={SK} strokeWidth={SW}
      />

      {/* ══ TOP HALF ═════════════════════════════════════════════════════════ */}

      {/* Penalty box */}
      <rect x={PB_X} y={PAD} width={PB_W} height={PB_H}
        fill="none" stroke={SK} strokeWidth={SW} />

      {/* Goal area (6-yard box) */}
      <rect x={GA_X} y={PAD} width={GA_W} height={GA_H}
        fill="none" stroke={SK} strokeWidth={SW} />

      {/* Penalty spot */}
      <circle cx={cx} cy={tPsY} r={3} fill={SK} />

      {/* Penalty arc — curves toward centre, clipped outside penalty box */}
      <circle cx={cx} cy={tPsY} r={ARC_R}
        fill="none" stroke={SK} strokeWidth={SW}
        clipPath="url(#arcClipTop)" />

      {/* Goal (outside top edge) */}
      <rect
        x={(W - GOAL_W) / 2} y={PAD - GOAL_D}
        width={GOAL_W} height={GOAL_D}
        fill="rgba(255,255,255,0.12)" stroke={SK} strokeWidth={SW}
      />

      {/* ══ CORNER ARCS ══════════════════════════════════════════════════════ */}
      {/* bottom-left */}
      <path d={`M ${PAD} ${H - PAD - CORNER_R} A ${CORNER_R} ${CORNER_R} 0 0 0 ${PAD + CORNER_R} ${H - PAD}`}
        fill="none" stroke={SK} strokeWidth={SW} />
      {/* bottom-right */}
      <path d={`M ${W - PAD - CORNER_R} ${H - PAD} A ${CORNER_R} ${CORNER_R} 0 0 0 ${W - PAD} ${H - PAD - CORNER_R}`}
        fill="none" stroke={SK} strokeWidth={SW} />
      {/* top-left */}
      <path d={`M ${PAD + CORNER_R} ${PAD} A ${CORNER_R} ${CORNER_R} 0 0 0 ${PAD} ${PAD + CORNER_R}`}
        fill="none" stroke={SK} strokeWidth={SW} />
      {/* top-right */}
      <path d={`M ${W - PAD} ${PAD + CORNER_R} A ${CORNER_R} ${CORNER_R} 0 0 0 ${W - PAD - CORNER_R} ${PAD}`}
        fill="none" stroke={SK} strokeWidth={SW} />
    </svg>
  );
}

// ─── Grass stripes ────────────────────────────────────────────────────────────
function GrassStripes() {
  const stripeCount = 10;
  const stripeH = H / stripeCount;
  const dark  = 'rgba(0,0,0,0.06)';
  const light = 'rgba(255,255,255,0.03)';
  return (
    <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
      viewBox={`0 0 ${W} ${H}`}>
      {Array.from({ length: stripeCount }, (_, i) => (
        <rect key={i} x={0} y={i * stripeH} width={W} height={stripeH}
          fill={i % 2 === 0 ? dark : light} />
      ))}
    </svg>
  );
}

// ─── Single player token ──────────────────────────────────────────────────────
function PlayerToken({ player, x, y, num }) {
  const left = x * W;
  const top  = y * H;

  const displayName = (() => {
    const parts = player.name.split(' ');
    // If name has initials prefix (e.g. "M. Salah") use as-is; else use last name
    if (parts[0].endsWith('.')) return player.name;
    return parts.length > 1 ? parts[parts.length - 1] : player.name;
  })();

  return (
    <div style={{
      position: 'absolute',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      transform: 'translate(-50%, -50%)',
      left,
      top,
      width: 62,
      zIndex: 2,
      cursor: 'default',
    }}>
      {/* photo + badge */}
      <div style={{ position: 'relative' }}>
        <img
          src={player.photo}
          alt={player.name}
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid rgba(255,255,255,0.95)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.55)',
            background: '#2d8a4e',
            display: 'block',
          }}
        />
        <div style={{
          position: 'absolute',
          top: -5,
          right: -2,
          width: 17,
          height: 17,
          borderRadius: '50%',
          background: '#0f62fe',
          color: '#fff',
          fontSize: 9,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1.5px solid #fff',
          boxShadow: '0 1px 4px rgba(0,0,0,0.45)',
          zIndex: 3,
        }}>{num}</div>
      </div>
      {/* name */}
      <span style={{
        marginTop: 4,
        fontSize: 10,
        fontWeight: 700,
        color: '#ffffff',
        textAlign: 'center',
        textShadow: '0 1px 5px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.9)',
        lineHeight: 1.2,
        maxWidth: 62,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        letterSpacing: 0.2,
      }}>{displayName}</span>
    </div>
  );
}

// ─── FormationBoard ────────────────────────────────────────────────────────────
function FormationBoard({ players = [] }) {
  const hasPlayers = players.length >= 11;

  return (
    <div style={{
      position: 'relative',
      width: W,
      height: H,
      borderRadius: 12,
      overflow: 'visible',         // allow goal rects to show outside
      fontFamily: '-apple-system, "Segoe UI", sans-serif',
    }}>
      {/* Pitch surface */}
      <div style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 12,
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #2e9e52 0%, #38b562 30%, #2e9e52 50%, #38b562 70%, #2e9e52 100%)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.25), 0 8px 32px rgba(0,0,0,0.35)',
      }}>
        <GrassStripes />
      </div>

      {/* SVG markings — overflow: visible so goals outside pitch render */}
      <div style={{ position: 'absolute', inset: 0, borderRadius: 12, overflow: 'visible', zIndex: 1 }}>
        <FieldMarkings />
      </div>

      {/* Empty state */}
      {!hasPlayers && (
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255,255,255,0.80)',
          fontSize: 16,
          fontWeight: 500,
          textAlign: 'center',
          padding: '0 2.5rem',
          textShadow: '0 1px 4px rgba(0,0,0,0.6)',
        }}>
          Click{' '}
          <strong style={{ color: '#fff', margin: '0 0.35em' }}>
            Generate Random Team
          </strong>{' '}
          to see the formation
        </div>
      )}

      {/* Player tokens */}
      {hasPlayers && SLOTS.map((slot, i) => (
        <PlayerToken
          key={players[i].name + i}
          player={players[i]}
          x={slot.x}
          y={slot.y}
          num={slot.num}
        />
      ))}
    </div>
  );
}

export default FormationBoard;
