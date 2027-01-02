import React from 'react';
import './CampusGuide.css';

/* Deterministic crisp QR matrix SVG */
const QrSvg = ({ size = 76, color = '#0F172A' }) => {
  const modules = [
    [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0],
    [0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1],
    [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 0],
    [1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1],
  ];

  return (
    <svg width={size} height={size} viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
      {modules.map((row, r) =>
        row.map((cell, c) =>
          cell ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill={color} /> : null
        )
      )}
    </svg>
  );
};

/* Rounded Isometric 3D Platform */
const IsoRoundedPad = ({ cx, cy, rx, ry, depth = 15, glowId }) => {
  const T = [cx, cy - ry];
  const R = [cx + rx, cy];
  const B = [cx, cy + ry];
  const L = [cx - rx, cy];
  const k = 0.22;
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const T_l = lerp(T, L, k), T_r = lerp(T, R, k);
  const R_t = lerp(R, T, k), R_b = lerp(R, B, k);
  const B_r = lerp(B, R, k), B_l = lerp(B, L, k);
  const L_b = lerp(L, B, k), L_t = lerp(L, T, k);

  const topPath = `M ${T_r[0]} ${T_r[1]} L ${R_t[0]} ${R_t[1]} Q ${R[0]} ${R[1]} ${R_b[0]} ${R_b[1]} L ${B_r[0]} ${B_r[1]} Q ${B[0]} ${B[1]} ${B_l[0]} ${B_l[1]} L ${L_b[0]} ${L_b[1]} Q ${L[0]} ${L[1]} ${L_t[0]} ${L_t[1]} L ${T_l[0]} ${T_l[1]} Q ${T[0]} ${T[1]} ${T_r[0]} ${T_r[1]} Z`;
  const skirtPath = `M ${L[0]} ${L[1]} Q ${L[0]} ${L[1] + 2} ${L_b[0]} ${L_b[1]} L ${B_l[0]} ${B_l[1]} Q ${B[0]} ${B[1]} ${B_r[0]} ${B_r[1]} L ${R_b[0]} ${R_b[1]} Q ${R[0]} ${R[1] + 2} ${R[0]} ${R[1]} L ${R[0]} ${R[1] + depth} Q ${R[0]} ${R[1] + depth + 2} ${R_b[0]} ${R_b[1] + depth} L ${B_r[0]} ${B_r[1] + depth} Q ${B[0]} ${B[1] + depth} ${B_l[0]} ${B_l[1] + depth} L ${L_b[0]} ${L_b[1] + depth} Q ${L[0]} ${L[1] + depth + 2} ${L[0]} ${L[1] + depth} Z`;

  return (
    <g>
      <ellipse cx={cx} cy={cy + depth + 12} rx={rx * 0.94} ry={ry * 0.94} fill={glowId || 'rgba(79,70,229,0.12)'} filter="url(#eel-ao-blur)" />
      <path d={skirtPath} fill="url(#eel-slab-skirt)" />
      <path d={topPath} fill="url(#eel-slab-top)" stroke="rgba(255,255,255,0.98)" strokeWidth="2" />
    </g>
  );
};

/* Isometric grid lines at +/- 30 degrees on 1440x810 */
const isoGridLines = () => {
  const lines = [];
  const step = 64;
  for (let x = -900; x <= 2200; x += step) {
    lines.push(
      <line key={`a-${x}`} x1={x} y1={0} x2={x + 1403} y2={810} stroke="rgba(99,102,241,0.042)" strokeWidth="1" />,
      <line key={`b-${x}`} x1={x} y1={810} x2={x + 1403} y2={0} stroke="rgba(99,102,241,0.042)" strokeWidth="1" />
    );
  }
  return lines;
};

const CampusGuide = () => {
  /* Single continuous unbroken 3D road path flowing smoothly across all 4 stages (01 -> 02 -> 03 -> 04) */
  const singleRouteD =
    'M 218 656 C 282 652, 314 636, 344 652 C 406 686, 466 662, 538 574 C 578 524, 608 548, 646 570 C 714 610, 784 574, 858 428 C 896 354, 948 432, 1016 404 C 1064 382, 1088 332, 1148 304 C 1204 278, 1260 326, 1326 300';

  /* Phone & tablet road: zig-zags down between the stages on a 375x900 canvas */
  const mobileRouteD =
    'M 112 120 C 112 214, 264 168, 264 262 L 264 356 C 264 452, 110 408, 110 500 L 110 592 C 110 690, 258 644, 258 740';

  const chevrons = [
    [446, 656, -28],
    [764, 560, -34],
    [1072, 358, -32],
  ];

  return (
    <section id="educrop-events-loop" className="eel-section" aria-label="Educrop School Events Loop">
      {/* Unified 1440x810 Isometric SVG Grid */}
      <svg className="eel-stage-svg" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <g>{isoGridLines()}</g>
      </svg>

      {/* Single Continuous 3D Road + White Dashed Centerline + Double Chevrons */}
      <svg className="eel-ribbon-svg" viewBox="0 0 1440 810" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="eel-road-single" gradientUnits="userSpaceOnUse" x1="218" y1="656" x2="1326" y2="300">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="14%" stopColor="#0B63F6" />
            <stop offset="32%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="64%" stopColor="#10B981" />
            <stop offset="80%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id="eel-bevel-single" gradientUnits="userSpaceOnUse" x1="218" y1="656" x2="1326" y2="300">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="35%" stopColor="#3730A3" />
            <stop offset="66%" stopColor="#065F46" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
          <filter id="eel-ribbon-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        <g className="eel-ribbon-group">
          {/* Soft floor shadow */}
          <path
            d={singleRouteD}
            transform="translate(0, 7)"
            fill="none"
            stroke="rgba(15, 23, 42, 0.14)"
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#eel-ribbon-shadow)"
          />
          {/* 3D under-bevel edge */}
          <path
            d={singleRouteD}
            transform="translate(0, 3.5)"
            fill="none"
            stroke="url(#eel-bevel-single)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          />
          {/* Main vibrant continuous gradient road */}
          <path
            d={singleRouteD}
            fill="none"
            stroke="url(#eel-road-single)"
            strokeWidth="21"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle top edge highlight */}
          <path
            d={singleRouteD}
            transform="translate(0, -8.5)"
            fill="none"
            stroke="rgba(255, 255, 255, 0.42)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crisp white dashed centerline */}
          <path
            d={singleRouteD}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="7 9"
            opacity="0.92"
            className="eel-ribbon-dash-anim"
          />
          {/* White double-chevron directional arrows */}
          {chevrons.map(([cx, cy, rot], i) => (
            <g
              key={i}
              transform={`translate(${cx}, ${cy}) rotate(${rot})`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M -5 -4 L 0 0 L -5 4" />
              <path d="M 1 -4 L 6 0 L 1 4" />
            </g>
          ))}
        </g>
      </svg>

      {/* ==================== LEFT-TOP HERO BLOCK ==================== */}
      <header className="eel-hero">
        <h2 className="eel-h2">
          <span className="eel-h2-line1">School Events.</span>
          <span className="eel-h2-line2">
            <span className="eel-ink">Passes to </span>
            <span className="eel-grad-text">live stage.</span>
          </span>
        </h2>

        <p className="eel-subhead">
          Create events with per-child guest limits, issue one branded family QR
          pass for fast event-day gate check-in, and share live or recorded
          YouTube streams right inside the Parent App.
        </p>
      </header>

      {/* Desktop: this wrapper has no box of its own. Phone & tablet: the zig-zag canvas. */}
      <div className="eel-track">
      <svg className="eel-mobile-road" viewBox="0 0 375 900" aria-hidden="true">
        <defs>
          <linearGradient id="eel-road-mobile" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="740">
            <stop offset="0%" stopColor="#0B63F6" />
            <stop offset="34%" stopColor="#7C3AED" />
            <stop offset="56%" stopColor="#0EA5E9" />
            <stop offset="76%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <path d={mobileRouteD} transform="translate(0, 4)" fill="none" stroke="rgba(30, 41, 99, 0.28)" strokeWidth="18" strokeLinecap="round" />
        <path d={mobileRouteD} fill="none" stroke="url(#eel-road-mobile)" strokeWidth="17" strokeLinecap="round" />
        <path
          d={mobileRouteD}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="7 9"
          opacity="0.92"
          className="eel-ribbon-dash-anim"
        />
      </svg>

      {/* ==================== 4 MATCHING 3D ISOMETRIC STAGE ASSETS ==================== */}
      <img loading="lazy" decoding="async" src="/assets/events-stage-1.webp" alt="Stage 01 — Admin Event Setup Console" className="eel-stage-asset eel-stage-asset-1" />
      <img loading="lazy" decoding="async" src="/assets/events-stage-2.webp" alt="Stage 02 — Digital Family QR Pass" className="eel-stage-asset eel-stage-asset-2" />
      <img loading="lazy" decoding="async" src="/assets/events-stage-3.webp" alt="Stage 03 — 1-Tap Gate QR Verification" className="eel-stage-asset eel-stage-asset-3" />
      <img loading="lazy" decoding="async" src="/assets/events-stage.webp" alt="Stage 04 — Live School Auditorium Stage" className="eel-stage-img" />

      {/* ==================== PLATFORM CORNER BADGES (01–04) ==================== */}
      <div className="eel-num-badge eel-num-1">01</div>
      <div className="eel-num-badge eel-num-2">02</div>
      <div className="eel-num-badge eel-num-3">03</div>
      <div className="eel-num-badge eel-num-4">04</div>

      {/* ==================== NODE 01–04 CLEAN CAPTIONS ==================== */}
      <div className="eel-node1-copy">
        <div className="eel-kicker">01 · THE EVENT ENGINE</div>
        <div className="eel-node-title">Admin Setup</div>
        <div className="eel-node-meta">1–10 guest limits · Class-wise</div>
      </div>

      <div className="eel-node2-copy">
        <div className="eel-kicker">02 · THE FAMILY PASS</div>
        <div className="eel-node-title">Parent Experience</div>
        <div className="eel-node-meta">1 shared QR pass per child</div>
      </div>

      <div className="eel-node3-copy">
        <div className="eel-kicker">03 · 1-TAP GATE CHECK-IN</div>
        <div className="eel-node-title">Gate Guard Verification</div>
        <div className="eel-node-meta">Single-scan · Admits all guests</div>
      </div>

      <div className="eel-node4-copy">
        <div className="eel-kicker">04 · THE PRIVATE BROADCAST</div>
        <div className="eel-node-title">Live Video Stream</div>
        <div className="eel-node-meta">Unlisted live &amp; recorded streams</div>
      </div>
      </div>
    </section>
  );
};

export default CampusGuide;
