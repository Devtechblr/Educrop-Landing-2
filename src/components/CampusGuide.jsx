import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Bus, Receipt, ShieldCheck, CheckCircle2 } from 'lucide-react';
import studentImg from '../assets/images/why_creative_innovation.png';
import './CampusGuide.css';

const BUBBLES = [
  { key: 'ams', icon: BookOpen, label: 'Academics', tone: 'blue' },
  { key: 'tms', icon: Bus, label: 'Transport', tone: 'teal' },
  { key: 'rms', icon: Receipt, label: 'Fees', tone: 'navy' },
];

const POINTS = [
  'Set up academics, fees, transport and visitors in days',
  'Teachers, parents and students on one simple app',
  'Live dashboards for principals and admins',
];

// Mini bar heights for the dashboard window (percent)
const BARS = [38, 62, 48, 80, 56, 92, 70];

const CampusGuide = () => {
  const navigate = useNavigate();

  return (
    <section className="cg-section" id="campus-guide" aria-labelledby="cg-title">
      <div className="cg-inner">
        {/* ── Visual ── */}
        <div className="cg-visual reveal-on-scroll" aria-hidden="true">
          <span className="cg-platform" />

          {/* Dashed connectors */}
          <svg className="cg-lines" viewBox="0 0 560 480" fill="none">
            <path className="cg-dash" d="M92 360 C 40 280, 60 170, 150 110 S 260 60, 300 90" />
            <path className="cg-dash" d="M370 372 C 450 380, 500 330, 486 262" />
            <path className="cg-arrow" d="M478 270 L486 258 L494 271" />
          </svg>

          {/* Student photo */}
          <div className="cg-photo">
            <img src={studentImg} alt="" loading="lazy" />
          </div>

          {/* Module bubbles on the arc */}
          {BUBBLES.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={b.key} className={`cg-bubble cg-bubble--${i + 1} tone-${b.tone}`}>
                <Icon size={24} strokeWidth={2} />
                <span className="cg-bubble-label">{b.label}</span>
              </div>
            );
          })}

          {/* EduCrop dashboard window */}
          <div className="cg-window">
            <div className="cg-window-bar">
              <i /><i /><i />
              <span>educrop · dashboard</span>
            </div>
            <div className="cg-window-body">
              <div className="cg-pane cg-pane--light">
                <span className="cg-skel cg-skel--title" />
                <span className="cg-skel cg-skel--line" />
                <div className="cg-avatars">
                  <span /><span /><span />
                </div>
                <span className="cg-skel cg-skel--btn" />
              </div>
              <div className="cg-pane cg-pane--blue">
                <span className="cg-pane-label">Attendance</span>
                <strong>96%</strong>
                <div className="cg-bars">
                  {BARS.map((h, i) => (
                    <span key={i} style={{ height: `${h}%`, animationDelay: `${0.6 + i * 0.07}s` }} />
                  ))}
                </div>
                <span className="cg-code cg-code--a" />
                <span className="cg-code cg-code--b" />
              </div>
            </div>
          </div>

          <div className="cg-chip">
            <ShieldCheck size={15} />
            Visitor verified
          </div>
        </div>

        {/* ── Copy ── */}
        <div className="cg-copy reveal-on-scroll stagger-1">
          <span className="cg-eyebrow">EduCrop Guide</span>
          <h2 id="cg-title" className="cg-title">
            Complete guide to <span>smart school management</span>
          </h2>
          <p className="cg-desc">
            Everything your institution needs to go digital — from the first login to daily
            attendance, fee receipts, bus tracking and visitor safety.
          </p>
          <ul className="cg-points">
            {POINTS.map((p) => (
              <li key={p}>
                <CheckCircle2 size={18} />
                {p}
              </li>
            ))}
          </ul>
          <div className="cg-ctas">
            <button type="button" className="cg-btn cg-btn--primary" onClick={() => navigate('/tutorials')}>
              Watch the tutorials <ArrowRight size={18} />
            </button>
            <button type="button" className="cg-btn cg-btn--ghost" onClick={() => navigate('/contact')}>
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusGuide;
