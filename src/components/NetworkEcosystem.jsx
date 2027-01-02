import React from 'react';
import { useNavigate } from 'react-router-dom';
import educropCenterLogo from '../assets/images/educrop-center-logo.png';

// ── Left Side: 3D Unorganized / Manual Chaos Assets ──
import unorganizedRegister from '../assets/images/unorganized-register.png';
import unorganizedCash from '../assets/images/unorganized-cash.png';
import unorganizedLogbook from '../assets/images/unorganized-logbook.png';
import unorganizedBusCall from '../assets/images/unorganized-bus-call.png';

// ── Right Side: 3D Organized Product Suite Assets ──
// AMS (Academic Management Suite)
import icon3dAms from '../assets/images/icon-3d-ams.png';
import floatingDiploma from '../assets/images/floating-diploma.png';
import floatingTrophy from '../assets/images/floating-trophy.png';
import floatingBook from '../assets/images/floating-book.png';

// VMS (Visitor Management Suite)
import icon3dVms from '../assets/images/icon-3d-vms.png';
import vms3dBadge from '../assets/images/vms-3d-badge.png';
import vms3dGate from '../assets/images/vms-3d-gate.png';
import tileTag from '../assets/images/tile-tag.png';

// RMS (Resource, Inventory & Fee Management Suite)
import icon3dRms from '../assets/images/icon-3d-rms.png';
import tileCards from '../assets/images/tile-cards.png';
import tileCalendar from '../assets/images/tile-calendar.png';
import floatingBackpack from '../assets/images/floating-backpack.png';

// TMS (Transport Management Suite)
import icon3dTms from '../assets/images/icon-3d-tms.png';
import tms3dPin from '../assets/images/tms-3d-pin.png';
import floatingGlobe from '../assets/images/floating-globe.png';
import tileTrain from '../assets/images/tile-train.png';

// SMS (Staff Management Suite)
import icon3dSms from '../assets/images/icon-3d-sms.png';
import sms3dClock from '../assets/images/sms-3d-clock.png';
import sms3dStaff from '../assets/images/sms-3d-staff.png';

import './NetworkEcosystem.css';

/**
 * NetworkEcosystem - Precision Hyperpure (Zomato) Network Architecture
 *
 * CONCEPT:
 * - LEFT SIDE (Unorganized): Traditional manual chaos (Paper Registers, Cash Queues, Logbooks, Bus Call Delays)
 *   flows horizontally toward badges, shrinking in scale (1.18 -> 0.14) and sliding INSIDE the tube opening.
 * - CENTER HUB: EduCrop Enterprise Platform unifies, digitizes, and organizes campus operations.
 * - RIGHT SIDE (Organized): The 5 flagship digital systems (AMS, RMS, VMS, TMS, SMS)
 *   emerge from inside the tube badges as tiny dots (0.14) and expand (0.14 -> 1.18) with rich 3D product renders!
 */
const NetworkEcosystem = () => {
  const navigate = useNavigate();

  // Scroll to a system section smoothly
  const scrollToSystem = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/product#${id}`);
    }
  };

  const getBadgeInteractionProps = (id, label) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `Explore ${label} module`,
    onClick: () => scrollToSystem(id),
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToSystem(id);
      }
    },
  });

  // 1729 x 700 Canvas Dimensions
  // Center Card: x = 864.5, y = 350. Card Width: 270 (x: 729.5 to 999.5), Height: 124

  // ── 1. Full Conveyor Paths (Rails + Dashed conveyor streams) ──
  // Left 3 Unorganized Inputs
  const fullLeftTop = "M 0 203 L 520 203 C 625 203 665 335 729.5 335";
  const fullLeftMid = "M 0 350 L 729.5 350";
  const fullLeftBot = "M 0 497 L 520 497 C 625 497 665 365 729.5 365";

  // Right 5 Organized Outputs (AMS, RMS, VMS, TMS, SMS)
  const fullRightAms = "M 999.5 326 C 1065 326 1105 110 1205 110 L 1729 110";
  const fullRightRms = "M 999.5 338 C 1065 338 1105 230 1205 230 L 1729 230";
  const fullRightVms = "M 999.5 350 L 1729 350";
  const fullRightTms = "M 999.5 362 C 1065 362 1105 470 1205 470 L 1729 470";
  const fullRightSms = "M 999.5 374 C 1065 374 1105 590 1205 590 L 1729 590";

  // ── 2. Bubble Runways (Strictly horizontal outside the badges) ──
  // Left: Starts offscreen (-70), moves into badge (450) where it shrinks and vanishes inside the tube
  const runwayLeftTop = "M -70 203 L 450 203";
  const runwayLeftMid = "M -70 350 L 435 350";
  const runwayLeftBot = "M -70 497 L 450 497";

  // Right: Emerges from badge (1260), expands and glides to offscreen right (1790)
  const runwayRightAms = "M 1260 110 L 1790 110";
  const runwayRightRms = "M 1260 230 L 1790 230";
  const runwayRightVms = "M 1260 350 L 1790 350";
  const runwayRightTms = "M 1260 470 L 1790 470";
  const runwayRightSms = "M 1260 590 L 1790 590";

  const dur = "8s";

  return (
    <section className="network-ecosystem-section" id="network-ecosystem">
      <div className="network-ecosystem-wrapper">

        {/* ── Section Header ── */}
        <div className="network-header-wrap">
          <h2 className="network-eyebrow-text">From scattered tools to one connected system</h2>
          <div className="network-main-title">
            <span className="network-title-text">Paper registers, separate apps and endless follow-up calls go in — five connected modules come out.</span>
          </div>
        </div>

        {/* ── SVG Pipeline Canvas (Desktop Horizontal: 1729 x 700, Mobile/Tablet Vertical: 480 x 845) ── */}
        <div className="network-canvas-container">
          <svg
            viewBox="0 0 1729 700"
            className="network-svg-canvas network-svg-desktop"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Center Hub Card Glow Filter */}
              <filter id="hubCardGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="16" stdDeviation="24" floodColor="#0f172a" floodOpacity="0.08" />
                <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.04" />
              </filter>

              {/* Bubble Drop Shadow Filter */}
              <filter id="bubbleShadow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.09" />
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.05" />
              </filter>

              {/* Badge Elevation Shadow Filter */}
              <filter id="badgeShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.08" />
                <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.04" />
              </filter>

              {/* Left Unorganized Track Gradients (Slate/Rose warning tones) */}
              <linearGradient id="gradTrackLeftTop" x1="0" y1="0" x2="730" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#d5dceb" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#a9b7d0" stopOpacity="0.85" />
              </linearGradient>

              <linearGradient id="gradTrackLeftMid" x1="0" y1="0" x2="730" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#d5dceb" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#a9b7d0" stopOpacity="0.85" />
              </linearGradient>

              <linearGradient id="gradTrackLeftBot" x1="0" y1="0" x2="730" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#d5dceb" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#a9b7d0" stopOpacity="0.85" />
              </linearGradient>

              {/* Right Organized Track Gradients (Clean pastel themes) */}
              {/* AMS (Royal Sky) */}
              <linearGradient id="gradTrackAms" x1="1000" y1="0" x2="1729" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eff6ff" stopOpacity="0.25" />
              </linearGradient>

              {/* VMS (Emerald Green) */}
              <linearGradient id="gradTrackVms" x1="1000" y1="0" x2="1729" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c7d7fe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#dbe6ff" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eef4ff" stopOpacity="0.25" />
              </linearGradient>

              {/* RMS (Pastel Peach/Coral) */}
              <linearGradient id="gradTrackRms" x1="1000" y1="0" x2="1729" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.25" />
              </linearGradient>

              {/* TMS (Warm Amber) */}
              <linearGradient id="gradTrackTms" x1="1000" y1="0" x2="1729" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#cffafe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#ecfeff" stopOpacity="0.25" />
              </linearGradient>

              {/* SMS (Soft Indigo) */}
              <linearGradient id="gradTrackSms" x1="1000" y1="0" x2="1729" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c7d2fe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eef2ff" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* ══════════════════════════════════════════════════════
                1. CONVEYOR TRACKS (Wide Translucent Rails)
               ══════════════════════════════════════════════════════ */}
            {/* Left 3 Unorganized Tracks */}
            <path d={fullLeftTop} fill="none" stroke="url(#gradTrackLeftTop)" strokeWidth="24" strokeLinecap="round" />
            <path d={fullLeftMid} fill="none" stroke="url(#gradTrackLeftMid)" strokeWidth="24" strokeLinecap="round" />
            <path d={fullLeftBot} fill="none" stroke="url(#gradTrackLeftBot)" strokeWidth="24" strokeLinecap="round" />

            {/* Right 5 Organized Tracks: AMS, RMS, VMS, TMS, SMS */}
            <path d={fullRightAms} fill="none" stroke="url(#gradTrackAms)" strokeWidth="22" strokeLinecap="round" />
            <path d={fullRightRms} fill="none" stroke="url(#gradTrackRms)" strokeWidth="22" strokeLinecap="round" />
            <path d={fullRightVms} fill="none" stroke="url(#gradTrackVms)" strokeWidth="22" strokeLinecap="round" />
            <path d={fullRightTms} fill="none" stroke="url(#gradTrackTms)" strokeWidth="22" strokeLinecap="round" />
            <path d={fullRightSms} fill="none" stroke="url(#gradTrackSms)" strokeWidth="22" strokeLinecap="round" />

            {/* ══════════════════════════════════════════════════════
                2. ANIMATED DASHED CONVEYOR BELT STREAMS
               ══════════════════════════════════════════════════════ */}
            {/* Left 3 Tracks (Dashes flow INWARD towards center hub) */}
            <path d={fullLeftTop} fill="none" stroke="#64748b" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-left" />
            <path d={fullLeftMid} fill="none" stroke="#64748b" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-left" />
            <path d={fullLeftBot} fill="none" stroke="#64748b" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-left" />

            {/* Right 5 Tracks (Dashes flow OUTWARD away from center hub) */}
            <path d={fullRightAms} fill="none" stroke="#0061ec" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-right" />
            <path d={fullRightRms} fill="none" stroke="#0284c7" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-right" />
            <path d={fullRightVms} fill="none" stroke="#1d4ed8" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-right" />
            <path d={fullRightTms} fill="none" stroke="#0891b2" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-right" />
            <path d={fullRightSms} fill="none" stroke="#4f46e5" strokeWidth="2.8" strokeDasharray="6 9" className="track-dash-flow-right" />

            {/* ══════════════════════════════════════════════════════
                3. GLIDING BUBBLES (Rendered BEFORE badges so they enter/exit behind)
               ══════════════════════════════════════════════════════ */}

            {/* ── LEFT TRACK 1: UNORGANIZED (Paper Attendance & Manual Registers) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftTop} dur={dur} repeatCount="indefinite" begin="0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="0s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedRegister} alt="Manual Register" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftTop} dur={dur} repeatCount="indefinite" begin="-2s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-2s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-2s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedLogbook} alt="Paper Logbook" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftTop} dur={dur} repeatCount="indefinite" begin="-4s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-4s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-4s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedRegister} alt="Manual Register" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftTop} dur={dur} repeatCount="indefinite" begin="-6s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-6s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-6s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedCash} alt="Paper Vouchers" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── LEFT TRACK 2: FRAGMENTED (Cash Queues & Disconnected Fee Receipts) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftMid} dur={dur} repeatCount="indefinite" begin="-0.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-0.5s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-0.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedCash} alt="Cash Receipts" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftMid} dur={dur} repeatCount="indefinite" begin="-2.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-2.5s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-2.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedRegister} alt="Manual Grading" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftMid} dur={dur} repeatCount="indefinite" begin="-4.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-4.5s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-4.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedCash} alt="Paper Fees" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftMid} dur={dur} repeatCount="indefinite" begin="-6.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-6.5s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-6.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedLogbook} alt="Spreadsheet Delays" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── LEFT TRACK 3: MANUAL OPS (Visitor Sign-in Books & Bus Delay Calls) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftBot} dur={dur} repeatCount="indefinite" begin="-1.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-1.0s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-1.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedLogbook} alt="Visitor Paper Register" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftBot} dur={dur} repeatCount="indefinite" begin="-3.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-3.0s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-3.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedBusCall} alt="Lost Bus Calls" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftBot} dur={dur} repeatCount="indefinite" begin="-5.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-5.0s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-5.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedRegister} alt="Manual Gate Ledger" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayLeftBot} dur={dur} repeatCount="indefinite" begin="-7.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="1.18;0.95;0.68;0.40;0.14" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-7.0s" />
                <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur={dur} repeatCount="indefinite" begin="-7.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={unorganizedBusCall} alt="Transit Confusion" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── RIGHT TRACK 1: AMS (Academic Management Suite - 100% 3D Assets) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightAms} dur={dur} repeatCount="indefinite" begin="0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="0s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={icon3dAms} alt="AMS 3D Suite" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightAms} dur={dur} repeatCount="indefinite" begin="-2s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={floatingDiploma} alt="Digital Certificates" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightAms} dur={dur} repeatCount="indefinite" begin="-4s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={floatingTrophy} alt="Student Awards" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightAms} dur={dur} repeatCount="indefinite" begin="-6s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bfdbfe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={floatingBook} alt="Academic Curriculum" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── RIGHT TRACK 2: RMS (Receipt & Resource Management - 100% 3D Assets) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightRms} dur={dur} repeatCount="indefinite" begin="-0.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-0.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-0.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={icon3dRms} alt="RMS 3D Suite" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightRms} dur={dur} repeatCount="indefinite" begin="-2.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tileCards} alt="Fee Management" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightRms} dur={dur} repeatCount="indefinite" begin="-4.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tileCalendar} alt="Payroll & Due Dates" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightRms} dur={dur} repeatCount="indefinite" begin="-6.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#bae6fd" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={floatingBackpack} alt="Financial Reporting" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── RIGHT TRACK 3: VMS (Visitor Management Suite - 100% 3D Assets) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightVms} dur={dur} repeatCount="indefinite" begin="-1.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-1.0s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-1.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d7fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={icon3dVms} alt="VMS 3D Shield" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightVms} dur={dur} repeatCount="indefinite" begin="-3.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-3.0s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-3.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d7fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={vms3dBadge} alt="Instant ID Scanning" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightVms} dur={dur} repeatCount="indefinite" begin="-5.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-5.0s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-5.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d7fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={vms3dGate} alt="QR Code Speed Gate" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightVms} dur={dur} repeatCount="indefinite" begin="-7.0s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-7.0s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-7.0s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d7fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tileTag} alt="Digital Watchlist Tag" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── RIGHT TRACK 4: TMS (Transport Management Suite - 100% 3D Assets) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightTms} dur={dur} repeatCount="indefinite" begin="-1.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-1.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-1.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#a5f3fc" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={icon3dTms} alt="TMS 3D Bus" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightTms} dur={dur} repeatCount="indefinite" begin="-3.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-3.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-3.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#a5f3fc" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tms3dPin} alt="Live GPS Pin" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightTms} dur={dur} repeatCount="indefinite" begin="-5.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-5.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-5.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#a5f3fc" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={floatingGlobe} alt="Campus GPS Network" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightTms} dur={dur} repeatCount="indefinite" begin="-7.5s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-7.5s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-7.5s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#a5f3fc" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tileTrain} alt="Transit Fleet Routes" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ── RIGHT TRACK 5: SMS (Staff Management Suite - 100% 3D Assets) ── */}
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightSms} dur={dur} repeatCount="indefinite" begin="-0.8s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-0.8s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-0.8s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={icon3dSms} alt="SMS 3D Suite" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightSms} dur={dur} repeatCount="indefinite" begin="-2.8s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2.8s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-2.8s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={sms3dClock} alt="Staff Attendance" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightSms} dur={dur} repeatCount="indefinite" begin="-4.8s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4.8s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-4.8s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={tileCalendar} alt="Leave Calendar" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>
            <g className="moving-bubble-group">
              <animateMotion path={runwayRightSms} dur={dur} repeatCount="indefinite" begin="-6.8s" keyPoints="0;1" keyTimes="0;1" />
              <g>
                <animateTransform attributeName="transform" type="scale" values="0.14;0.40;0.68;0.95;1.18" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6.8s" />
                <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur={dur} repeatCount="indefinite" begin="-6.8s" />
                <circle cx="0" cy="0" r="36" fill="#ffffff" stroke="#c7d2fe" strokeWidth="1.5" filter="url(#bubbleShadow)" />
                <foreignObject x="-26" y="-26" width="52" height="52">
                  <div className="svg-bubble-circle-content">
                    <img src={sms3dStaff} alt="Staff Profiles" className="bubble-3d-img" />
                  </div>
                </foreignObject>
              </g>
            </g>

            {/* ══════════════════════════════════════════════════════
                4. TRACK PILL BADGES
                Rendered AFTER bubbles so bubbles slide INSIDE behind them
                Left: UNORGANIZED, FRAGMENTED, MANUAL OPS
                Right: AMS, RMS, VMS, TMS, SMS
               ══════════════════════════════════════════════════════ */}
            {/* Top Left: Paper records */}
            <g transform="translate(355, 181)" filter="url(#badgeShadow)" className="network-track-badge unorganized-badge">
              <rect width="210" height="44" rx="22" fill="#f4f7fb" stroke="#a9b7d0" strokeWidth="1.5" />
              <text x="105" y="27" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="13" fontWeight="800" fill="#334155" letterSpacing="0.08em">
                PAPER RECORDS
              </text>
            </g>

            {/* Mid Left: Separate apps */}
            <g transform="translate(355, 328)" filter="url(#badgeShadow)" className="network-track-badge unorganized-badge">
              <rect width="210" height="44" rx="22" fill="#f4f7fb" stroke="#a9b7d0" strokeWidth="1.5" />
              <text x="105" y="27" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="13" fontWeight="800" fill="#334155" letterSpacing="0.08em">
                SEPARATE APPS
              </text>
            </g>

            {/* Bot Left: Manual follow-ups */}
            <g transform="translate(355, 475)" filter="url(#badgeShadow)" className="network-track-badge unorganized-badge">
              <rect width="210" height="44" rx="22" fill="#f4f7fb" stroke="#a9b7d0" strokeWidth="1.5" />
              <text x="105" y="27" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="13" fontWeight="800" fill="#334155" letterSpacing="0.08em">
                MANUAL FOLLOW-UPS
              </text>
            </g>

            {/* Right Badge 1: AMS */}
            <g
              transform="translate(1210, 88)"
              filter="url(#badgeShadow)"
              className="network-track-badge system-badge badge-ams"
              {...getBadgeInteractionProps('ams', 'AMS')}
            >
              <rect width="144" height="44" rx="22" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.5" />
              <text x="72" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill="#1e40af" letterSpacing="0.1em">
                AMS
              </text>
            </g>

            {/* Right Badge 2: RMS */}
            <g
              transform="translate(1210, 208)"
              filter="url(#badgeShadow)"
              className="network-track-badge system-badge badge-rms"
              {...getBadgeInteractionProps('rms', 'RMS')}
            >
              <rect width="144" height="44" rx="22" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1.5" />
              <text x="72" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill="#075985" letterSpacing="0.1em">
                RMS
              </text>
            </g>

            {/* Right Badge 3: VMS */}
            <g
              transform="translate(1210, 328)"
              filter="url(#badgeShadow)"
              className="network-track-badge system-badge badge-vms"
              {...getBadgeInteractionProps('vms', 'VMS')}
            >
              <rect width="144" height="44" rx="22" fill="#eef4ff" stroke="#c7d7fe" strokeWidth="1.5" />
              <text x="72" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill="#1e3a8a" letterSpacing="0.1em">
                VMS
              </text>
            </g>

            {/* Right Badge 4: TMS */}
            <g
              transform="translate(1210, 448)"
              filter="url(#badgeShadow)"
              className="network-track-badge system-badge badge-tms"
              {...getBadgeInteractionProps('tms', 'TMS')}
            >
              <rect width="144" height="44" rx="22" fill="#ecfeff" stroke="#a5f3fc" strokeWidth="1.5" />
              <text x="72" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill="#155e75" letterSpacing="0.1em">
                TMS
              </text>
            </g>

            {/* Right Badge 5: SMS */}
            <g
              transform="translate(1210, 568)"
              filter="url(#badgeShadow)"
              className="network-track-badge system-badge badge-sms"
              {...getBadgeInteractionProps('sms', 'SMS')}
            >
              <rect width="144" height="44" rx="22" fill="#eef2ff" stroke="#c7d2fe" strokeWidth="1.5" />
              <text x="72" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill="#3730a3" letterSpacing="0.1em">
                SMS
              </text>
            </g>

            {/* ══════════════════════════════════════════════════════
                5. CONCENTRIC PULSE RINGS (Hyperpure Breathing Radiance)
               ══════════════════════════════════════════════════════ */}
            <g transform="translate(864.5, 350)">
              {/* Outer Ring 3 */}
              <rect
                x="-195"
                y="-105"
                width="390"
                height="210"
                rx="48"
                fill="none"
                stroke="rgba(0, 97, 236, 0.16)"
                strokeWidth="1.5"
                className="hub-ripple-ring ring-3"
              />
              {/* Mid Ring 2 */}
              <rect
                x="-168"
                y="-88"
                width="336"
                height="176"
                rx="40"
                fill="none"
                stroke="rgba(0, 97, 236, 0.28)"
                strokeWidth="1.5"
                className="hub-ripple-ring ring-2"
              />
              {/* Inner Ring 1 */}
              <rect
                x="-146"
                y="-73"
                width="292"
                height="146"
                rx="32"
                fill="none"
                stroke="rgba(0, 97, 236, 0.45)"
                strokeWidth="1.5"
                className="hub-ripple-ring ring-1"
              />
            </g>

            {/* ══════════════════════════════════════════════════════
                6. CENTER HUB CARD (Clean White Floating Brand Card)
               ══════════════════════════════════════════════════════ */}
            <g transform="translate(864.5, 350)" filter="url(#hubCardGlow)" className="hub-card-group">
              <rect
                x="-135"
                y="-62"
                width="270"
                height="124"
                rx="26"
                fill="#ffffff"
                stroke="rgba(0, 97, 236, 0.35)"
                strokeWidth="1.5"
              />

              <foreignObject x="-135" y="-62" width="270" height="124">
                <div className="hub-card-content">
                  <img
                    src={educropCenterLogo}
                    alt="EduCrop Education Management Software"
                    className="hub-full-logo"
                  />
                </div>
              </foreignObject>
            </g>

          </svg>

          {/* ── Mobile & Tablet Vertical SVG Pipeline (480 x 845 viewBox) ── */}
          <svg
            viewBox="0 0 480 845"
            className="network-svg-canvas network-svg-mobile"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <filter id="hubCardGlowMob" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="14" stdDeviation="20" floodColor="#0f172a" floodOpacity="0.08" />
                <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#0f172a" floodOpacity="0.04" />
              </filter>

              <filter id="bubbleShadowMob" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0f172a" floodOpacity="0.09" />
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.05" />
              </filter>

              <filter id="badgeShadowMob" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0f172a" floodOpacity="0.08" />
                <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#0f172a" floodOpacity="0.04" />
              </filter>

              <linearGradient id="gradVertLeft" x1="0" y1="0" x2="0" y2="358" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#d5dceb" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#a9b7d0" stopOpacity="0.85" />
              </linearGradient>

              <linearGradient id="gradVertAms" x1="0" y1="462" x2="0" y2="845" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eff6ff" stopOpacity="0.25" />
              </linearGradient>

              <linearGradient id="gradVertRms" x1="0" y1="462" x2="0" y2="845" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#e0f2fe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.25" />
              </linearGradient>

              <linearGradient id="gradVertVms" x1="0" y1="462" x2="0" y2="845" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c7d7fe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#dbe6ff" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eef4ff" stopOpacity="0.25" />
              </linearGradient>

              <linearGradient id="gradVertTms" x1="0" y1="462" x2="0" y2="845" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#cffafe" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#ecfeff" stopOpacity="0.25" />
              </linearGradient>

              <linearGradient id="gradVertSms" x1="0" y1="462" x2="0" y2="845" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c7d2fe" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#e0e7ff" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#eef2ff" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* 1. VERTICAL CONVEYOR TRACKS */}
            {[
              { d: 'M 82 0 L 82 245 C 82 308 214 295 214 358', grad: 'url(#gradVertLeft)', dash: '#64748b', cls: 'track-dash-flow-left' },
              { d: 'M 240 0 L 240 358', grad: 'url(#gradVertLeft)', dash: '#64748b', cls: 'track-dash-flow-left' },
              { d: 'M 398 0 L 398 245 C 398 308 266 295 266 358', grad: 'url(#gradVertLeft)', dash: '#64748b', cls: 'track-dash-flow-left' },
            ].map((t, i) => (
              <g key={`v-in-${i}`}>
                <path d={t.d} fill="none" stroke={t.grad} strokeWidth="18" strokeLinecap="round" />
                <path d={t.d} fill="none" stroke={t.dash} strokeWidth="2.4" strokeDasharray="6 9" className={t.cls} />
              </g>
            ))}

            {[
              { d: 'M 214 462 C 214 525 50 515 50 582 L 50 845', grad: 'url(#gradVertAms)', dash: '#0061ec', cls: 'track-dash-flow-right' },
              { d: 'M 227 462 C 227 525 145 515 145 582 L 145 845', grad: 'url(#gradVertRms)', dash: '#0284c7', cls: 'track-dash-flow-right' },
              { d: 'M 240 462 L 240 845', grad: 'url(#gradVertVms)', dash: '#1d4ed8', cls: 'track-dash-flow-right' },
              { d: 'M 253 462 C 253 525 335 515 335 582 L 335 845', grad: 'url(#gradVertTms)', dash: '#0891b2', cls: 'track-dash-flow-right' },
              { d: 'M 266 462 C 266 525 430 515 430 582 L 430 845', grad: 'url(#gradVertSms)', dash: '#4f46e5', cls: 'track-dash-flow-right' },
            ].map((t, i) => (
              <g key={`v-out-${i}`}>
                <path d={t.d} fill="none" stroke={t.grad} strokeWidth="18" strokeLinecap="round" />
                <path d={t.d} fill="none" stroke={t.dash} strokeWidth="2.4" strokeDasharray="6 9" className={t.cls} />
              </g>
            ))}

            {/* 2. TOP GLIDING INPUT BUBBLES */}
            {[
              { path: 'M 82 -40 L 82 220', begin: '0s', img: unorganizedRegister, alt: 'Manual Register' },
              { path: 'M 82 -40 L 82 220', begin: '-3.5s', img: unorganizedLogbook, alt: 'Paper Logbook' },
              { path: 'M 240 -40 L 240 220', begin: '-1.2s', img: unorganizedCash, alt: 'Cash Receipts' },
              { path: 'M 240 -40 L 240 220', begin: '-4.7s', img: unorganizedRegister, alt: 'Manual Grading' },
              { path: 'M 398 -40 L 398 220', begin: '-2.2s', img: unorganizedBusCall, alt: 'Lost Bus Calls' },
              { path: 'M 398 -40 L 398 220', begin: '-5.7s', img: unorganizedLogbook, alt: 'Visitor Paper Register' },
            ].map((b, i) => (
              <g key={`vb-in-${i}`} className="moving-bubble-group">
                <animateMotion path={b.path} dur="7s" repeatCount="indefinite" begin={b.begin} keyPoints="0;1" keyTimes="0;1" />
                <g>
                  <animateTransform attributeName="transform" type="scale" values="1.06;0.9;0.68;0.4;0.14" keyTimes="0;0.35;0.65;0.88;1" dur="7s" repeatCount="indefinite" begin={b.begin} />
                  <animate attributeName="opacity" values="1;1;0.92;0.55;0" keyTimes="0;0.35;0.65;0.88;1" dur="7s" repeatCount="indefinite" begin={b.begin} />
                  <circle cx="0" cy="0" r="32" fill="#ffffff" stroke="#d5dceb" strokeWidth="1.5" filter="url(#bubbleShadowMob)" />
                  <foreignObject x="-26" y="-26" width="52" height="52">
                    <div className="svg-bubble-circle-content">
                      <img src={b.img} alt={b.alt} className="bubble-3d-img" />
                    </div>
                  </foreignObject>
                </g>
              </g>
            ))}

            {/* 3. BOTTOM GLIDING MODULE BUBBLES */}
            {[
              { path: 'M 50 610 L 50 885', begin: '0s', stroke: '#bfdbfe', img: icon3dAms, alt: 'AMS 3D Suite' },
              { path: 'M 50 610 L 50 885', begin: '-3.5s', stroke: '#bfdbfe', img: floatingDiploma, alt: 'Digital Certificates' },
              { path: 'M 145 610 L 145 885', begin: '-0.9s', stroke: '#bae6fd', img: icon3dRms, alt: 'RMS 3D Suite' },
              { path: 'M 145 610 L 145 885', begin: '-4.4s', stroke: '#bae6fd', img: tileCards, alt: 'Fee Management' },
              { path: 'M 240 610 L 240 885', begin: '-1.8s', stroke: '#c7d7fe', img: icon3dVms, alt: 'VMS 3D Shield' },
              { path: 'M 240 610 L 240 885', begin: '-5.3s', stroke: '#c7d7fe', img: vms3dBadge, alt: 'Instant ID Scanning' },
              { path: 'M 335 610 L 335 885', begin: '-2.6s', stroke: '#a5f3fc', img: icon3dTms, alt: 'TMS 3D Bus' },
              { path: 'M 335 610 L 335 885', begin: '-6.1s', stroke: '#a5f3fc', img: tms3dPin, alt: 'Live GPS Pin' },
              { path: 'M 430 610 L 430 885', begin: '-1.3s', stroke: '#c7d2fe', img: icon3dSms, alt: 'SMS 3D Suite' },
              { path: 'M 430 610 L 430 885', begin: '-4.8s', stroke: '#c7d2fe', img: sms3dClock, alt: 'Staff Attendance' },
            ].map((b, i) => (
              <g key={`vb-out-${i}`} className="moving-bubble-group">
                <animateMotion path={b.path} dur="7s" repeatCount="indefinite" begin={b.begin} keyPoints="0;1" keyTimes="0;1" />
                <g>
                  <animateTransform attributeName="transform" type="scale" values="0.14;0.4;0.68;0.9;1.06" keyTimes="0;0.12;0.35;0.65;1" dur="7s" repeatCount="indefinite" begin={b.begin} />
                  <animate attributeName="opacity" values="0;0.55;0.92;1;1" keyTimes="0;0.12;0.35;0.65;1" dur="7s" repeatCount="indefinite" begin={b.begin} />
                  <circle cx="0" cy="0" r="32" fill="#ffffff" stroke={b.stroke} strokeWidth="1.5" filter="url(#bubbleShadowMob)" />
                  <foreignObject x="-26" y="-26" width="52" height="52">
                    <div className="svg-bubble-circle-content">
                      <img src={b.img} alt={b.alt} className="bubble-3d-img" />
                    </div>
                  </foreignObject>
                </g>
              </g>
            ))}

            {/* 4. TOP INPUT PILL BADGES */}
            {[
              { x: 8, lines: ['PAPER', 'RECORDS'] },
              { x: 166, lines: ['SEPARATE', 'APPS'] },
              { x: 324, lines: ['MANUAL', 'FOLLOW-UPS'] },
            ].map((badge, i) => (
              <g key={`vbadge-in-${i}`} transform={`translate(${badge.x}, 203)`} filter="url(#badgeShadowMob)" className="network-track-badge unorganized-badge">
                <rect width="148" height="46" rx="23" fill="#f4f7fb" stroke="#a9b7d0" strokeWidth="1.5" />
                <text x="74" y="20" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="11.5" fontWeight="800" fill="#334155" letterSpacing="0.06em">
                  <tspan x="74" dy="0">{badge.lines[0]}</tspan>
                  <tspan x="74" dy="14">{badge.lines[1]}</tspan>
                </text>
              </g>
            ))}

            {/* 5. BOTTOM MODULE PILL BADGES */}
            {[
              { id: 'ams', x: 7, label: 'AMS', fill: '#eff6ff', stroke: '#bfdbfe', color: '#1e40af', cls: 'badge-ams' },
              { id: 'rms', x: 102, label: 'RMS', fill: '#f0f9ff', stroke: '#bae6fd', color: '#075985', cls: 'badge-rms' },
              { id: 'vms', x: 197, label: 'VMS', fill: '#eef4ff', stroke: '#c7d7fe', color: '#1e3a8a', cls: 'badge-vms' },
              { id: 'tms', x: 292, label: 'TMS', fill: '#ecfeff', stroke: '#a5f3fc', color: '#155e75', cls: 'badge-tms' },
              { id: 'sms', x: 387, label: 'SMS', fill: '#eef2ff', stroke: '#c7d2fe', color: '#3730a3', cls: 'badge-sms' },
            ].map((mod) => (
              <g
                key={mod.id}
                transform={`translate(${mod.x}, 582)`}
                filter="url(#badgeShadowMob)"
                className={`network-track-badge system-badge ${mod.cls}`}
                {...getBadgeInteractionProps(mod.id, mod.label)}
              >
                <rect width="86" height="44" rx="22" fill={mod.fill} stroke={mod.stroke} strokeWidth="1.5" />
                <text x="43" y="28" textAnchor="middle" fontFamily="Lexend, sans-serif" fontSize="16" fontWeight="800" fill={mod.color} letterSpacing="0.1em">
                  {mod.label}
                </text>
              </g>
            ))}

            {/* 6. CONCENTRIC PULSE RINGS */}
            <g transform="translate(240, 410)">
              <rect x="-167" y="-88" width="334" height="176" rx="42" fill="none" stroke="rgba(0, 97, 236, 0.16)" strokeWidth="1.5" className="hub-ripple-ring ring-3" />
              <rect x="-147" y="-75" width="294" height="150" rx="36" fill="none" stroke="rgba(0, 97, 236, 0.28)" strokeWidth="1.5" className="hub-ripple-ring ring-2" />
              <rect x="-129" y="-62" width="258" height="124" rx="30" fill="none" stroke="rgba(0, 97, 236, 0.45)" strokeWidth="1.5" className="hub-ripple-ring ring-1" />
            </g>

            {/* 7. CENTER HUB CARD */}
            <g transform="translate(240, 410)" filter="url(#hubCardGlowMob)" className="hub-card-group">
              <rect x="-118" y="-52" width="236" height="104" rx="24" fill="#ffffff" stroke="rgba(0, 97, 236, 0.35)" strokeWidth="1.5" />
              <foreignObject x="-118" y="-52" width="236" height="104">
                <div className="hub-card-content">
                  <img
                    src={educropCenterLogo}
                    alt="EduCrop Education Management Software"
                    className="hub-full-logo"
                  />
                </div>
              </foreignObject>
            </g>
          </svg>
        </div>

      </div>
    </section>
  );
};

export default NetworkEcosystem;
