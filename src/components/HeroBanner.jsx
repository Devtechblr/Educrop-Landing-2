import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, ChevronDown, Sparkles, CheckCircle2, Bus, Receipt, ShieldCheck,
  GraduationCap, Bell, BookOpen,
} from 'lucide-react';
import mockupImg from '../assets/images/hero-app-mockup.webp';
import googlePlayIcon from '../assets/images/google-play.png';
import './HeroBanner.css';

// Sample in-app alerts that cycle in the "live" panel
const FEED = [
  { id: 'att', icon: CheckCircle2, tone: 'green', title: 'Attendance marked', detail: 'Class 8-B · 38 of 40 present' },
  { id: 'bus', icon: Bus, tone: 'amber', title: 'Bus reached school', detail: 'Route 4 · all students on board' },
  { id: 'fee', icon: Receipt, tone: 'blue', title: 'Fee receipt sent', detail: 'Term 2 fee · shared with parent' },
  { id: 'vis', icon: ShieldCheck, tone: 'violet', title: 'Visitor checked in', detail: 'Main gate · QR verified' },
  { id: 'res', icon: GraduationCap, tone: 'pink', title: 'Results published', detail: 'Unit test 3 · Class 10-A' },
];

const MODULES = [
  { code: 'AMS', name: 'Academics', icon: BookOpen, tone: 'blue' },
  { code: 'RMS', name: 'Fees', icon: Receipt, tone: 'green' },
  { code: 'TMS', name: 'Transport', icon: Bus, tone: 'amber' },
  { code: 'VMS', name: 'Visitors', icon: ShieldCheck, tone: 'violet' },
];

const TIMES = ['Just now', '2 min ago', '5 min ago', '9 min ago'];

const HeroBanner = ({ onExplore }) => {
  const navigate = useNavigate();
  const [start, setStart] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const t = setInterval(() => setStart((s) => (s + FEED.length - 1) % FEED.length), 2800);
    return () => clearInterval(t);
  }, []);

  const visible = [0, 1, 2, 3].map((k) => FEED[(start + k) % FEED.length]);

  return (
    <main className="ec-hero" id="home">
      <div className="ec-hero-bg" aria-hidden="true">
        <span className="ec-dots" />
        <span className="ec-ring ec-ring-1" />
        <span className="ec-ring ec-ring-2" />
      </div>

      <div className="ec-hero-inner">
        {/* Left: message */}
        <div className="ec-hero-copy">
          <span className="ec-hero-pill">
            <Sparkles size={14} />
            All-in-one school management app
          </span>

          <h1 className="ec-hero-title">
            Run your school
            <br />
            the <span className="ec-hero-grad">smart way.</span>
          </h1>

          <p className="ec-hero-desc">
            Attendance, fees, transport and visitor safety — EduCrop connects principals,
            teachers, parents and students in one simple app.
          </p>

          <div className="ec-hero-ctas">
            <button type="button" className="ec-btn ec-btn-primary" onClick={() => navigate('/contact')}>
              Book a demo
              <ArrowRight size={18} />
            </button>
            <a
              href="https://play.google.com/store/apps/details?id=com.Educrop.printerwrapper"
              target="_blank"
              rel="noopener noreferrer"
              className="ec-btn ec-btn-store"
            >
              <img src={googlePlayIcon} alt="" width="22" height="22" />
              <span className="ec-store-text">
                <small>GET IT ON</small>
                Google Play
              </span>
            </a>
          </div>

          <div className="ec-modules">
            {MODULES.map((m) => {
              const ModIcon = m.icon;
              return (
                <button
                  type="button"
                  key={m.code}
                  className={`ec-module tone-${m.tone}`}
                  onClick={() => navigate('/product')}
                >
                  <span className="ec-module-icon"><ModIcon size={18} /></span>
                  <span className="ec-module-text">
                    <small>{m.code}</small>
                    {m.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: live school feed */}
        <div className="ec-live" aria-hidden="true">
          <div className="ec-mockup-backdrop" />
          <div className="ec-mockup">
            <img src={mockupImg} alt="" />
          </div>
          <div className="ec-live-card">
            <div className="ec-live-head">
              <span className="ec-live-title">Today at your school</span>
              <span className="ec-live-badge"><i /> Live</span>
            </div>
            <ul className="ec-live-list">
              {visible.map((item, k) => {
                const ItemIcon = item.icon;
                return (
                  <li key={item.id} className={`ec-live-item tone-${item.tone} ${k === 0 ? 'is-new' : ''}`}>
                    <span className="ec-live-icon"><ItemIcon size={18} /></span>
                    <span className="ec-live-text">
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </span>
                    <span className="ec-live-time">{TIMES[k]}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="ec-float-chip ec-chip-parents">
            <span className="ec-chip-icon"><Bell size={16} /></span>
            Parents notified instantly
          </div>
          <div className="ec-float-chip ec-chip-roles">
            <span className="ec-avatars">
              <span>P</span><span>T</span><span>S</span>
            </span>
            Principals · Teachers · Students
          </div>
        </div>
      </div>

      <button type="button" className="ec-scroll" onClick={onExplore} aria-label="Scroll down">
        <span>Explore EduCrop</span>
        <ChevronDown size={16} />
      </button>
    </main>
  );
};

export default HeroBanner;
