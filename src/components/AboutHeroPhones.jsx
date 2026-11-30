import React, { useEffect, useState } from 'react';
import { Star, Bell, TrendingUp, Signal, Wifi, BatteryFull } from 'lucide-react';
import appScreenTeacher from '../assets/images/phones/app-screen-teacher.png';
import appScreenAnnouncements from '../assets/images/phones/app-screen-announcements.png';
import appScreenLogin from '../assets/images/phones/app-screen-login.png';
import './AboutHeroPhones.css';

/**
 * About hero showcase: one phone that cycles through real EduCrop app
 * screens, with floating glass cards (growth chart, rating, live alert).
 * Screenshots are cropped to the phone's native viewport (378 x 819).
 */
const SCREENS = [
  { id: 'teacher', title: 'Teacher dashboard', image: appScreenTeacher },
  { id: 'announcements', title: 'Announcements', image: appScreenAnnouncements },
  { id: 'login', title: 'Secure login', image: appScreenLogin },
];

// Smooth upward trend for the chart card (viewBox 0 0 160 64)
const CHART_LINE = 'M2 54 C 18 50, 26 40, 40 42 S 62 30, 74 33 S 96 18, 108 22 S 132 8, 158 6';
const CHART_AREA = `${CHART_LINE} L158 64 L2 64 Z`;

const AboutHeroPhones = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused) return undefined;
    const t = setInterval(() => setActive((i) => (i + 1) % SCREENS.length), 3200);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="ahp-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ahp-glow" aria-hidden="true" />

      {/* Phone */}
      <div className="ahp-phone">
        <div className="ahp-phone-rim">
          <div className="ahp-screen">
            <div className="ahp-statusbar" aria-hidden="true">
              <span className="ahp-time">9:41</span>
              <span className="ahp-island" />
              <span className="ahp-sys">
                <Signal size={11} strokeWidth={2.6} />
                <Wifi size={11} strokeWidth={2.6} />
                <BatteryFull size={14} strokeWidth={2.2} />
              </span>
            </div>
            <div className="ahp-shots">
            {SCREENS.map((s, i) => (
              <img
                key={s.id}
                src={s.image}
                alt={i === active ? `EduCrop app: ${s.title}` : ''}
                aria-hidden={i !== active}
                className={`ahp-shot ${i === active ? 'is-active' : ''}`}
                loading="eager"
                draggable="false"
              />
            ))}
            </div>
          </div>
        </div>
        <span className="ahp-btn ahp-btn--power" aria-hidden="true" />
        <span className="ahp-btn ahp-btn--vol" aria-hidden="true" />
      </div>

      {/* Floating card: growth chart */}
      <div className="ahp-card ahp-card--chart" aria-hidden="true">
        <div className="ahp-chart-head">
          <span className="ahp-chart-icon"><TrendingUp size={13} /></span>
          <strong>96%</strong>
        </div>
        <small>Attendance today</small>
        <svg className="ahp-chart" viewBox="0 0 160 64" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ahpChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0061ec" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ahpChartStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <path d={CHART_AREA} fill="url(#ahpChartFill)" className="ahp-chart-area" />
          <path d={CHART_LINE} className="ahp-chart-line" pathLength="1" />
          <circle cx="158" cy="6" r="3.5" className="ahp-chart-dot" />
        </svg>
      </div>

      {/* Floating card: rating */}
      <div className="ahp-card ahp-card--rating" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={15} className="ahp-star" style={{ animationDelay: `${0.9 + i * 0.08}s` }} />
        ))}
        <span>Loved by schools</span>
      </div>

      {/* Floating card: live alert */}
      <div className="ahp-card ahp-card--alert" aria-hidden="true">
        <span className="ahp-alert-icon"><Bell size={14} /></span>
        <span className="ahp-alert-text">
          <strong>Fee received</strong>
          <small>Parent notified · just now</small>
        </span>
      </div>

      {/* Screen switcher */}
      <div className="ahp-dots" role="tablist" aria-label="App screens">
        {SCREENS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={s.title}
            className={`ahp-dot ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default AboutHeroPhones;
