import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, ChevronDown, CheckCircle2, Bus, CreditCard, ShieldCheck,
  GraduationCap,
} from 'lucide-react';
import mockupImg from '../assets/images/hero-app-mockup.webp';
import googlePlayIcon from '../assets/images/google-play.png';
import icon3dAms from '../assets/images/icon-3d-ams.png';
import icon3dRms from '../assets/images/icon-3d-rms.png';
import icon3dTms from '../assets/images/icon-3d-tms.png';
import icon3dVms from '../assets/images/icon-3d-vms.png';
import './HeroBanner.css';

// Sample in-app alerts that cycle in the "live" panel
const FEED = [
  { id: 'att', icon: CheckCircle2, tone: 'green', title: 'Attendance marked', detail: 'Class 8-B · 38 of 40 present' },
  { id: 'bus', icon: Bus, tone: 'amber', title: 'Bus reached school', detail: 'Route 4 · all students on board' },
  { id: 'fee', icon: CreditCard, tone: 'blue', title: 'Fee receipt sent', detail: 'Term 2 fee · shared with parent' },
  { id: 'vis', icon: ShieldCheck, tone: 'violet', title: 'Visitor checked in', detail: 'Main gate · QR verified' },
  { id: 'res', icon: GraduationCap, tone: 'pink', title: 'Results published', detail: 'Unit test 3 · Class 10-A' },
];

const MODULES = [
  { code: 'AMS', name: 'Academics', icon: icon3dAms, tone: 'blue' },
  { code: 'RMS', name: 'Fees', icon: icon3dRms, tone: 'green' },
  { code: 'TMS', name: 'Transport', icon: icon3dTms, tone: 'amber' },
  { code: 'VMS', name: 'Visitors', icon: icon3dVms, tone: 'violet' },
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
        <div className="ec-aura ec-aura-left" />
        <div className="ec-aura ec-aura-right" />
        <span className="ec-grid-lines" />
        <span className="ec-dots" />
        <span className="ec-ring ec-ring-1" />
        <span className="ec-ring ec-ring-2" />
      </div>

      <div className="ec-hero-inner">
        {/* Left: message */}
        <div className="ec-hero-copy">
          <div className="ec-hero-narrative">
            <h1 className="ec-hero-title">
              <span className="ec-hero-title-lead">Run your school</span>
              <span className="ec-hero-title-accent">
                the <span className="ec-hero-grad">smart way.</span>
              </span>
            </h1>

            <p className="ec-hero-subheading">
              Attendance, fees, transport and visitor safety
            </p>

            <p className="ec-hero-desc">
              EduCrop connects principals, teachers, parents and students in one simple app.
            </p>
          </div>

          <div className="ec-hero-action-group">
            <div className="ec-hero-ctas">
              <button type="button" className="ec-btn ec-btn-primary" onClick={() => navigate('/product')}>
                Explore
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
          </div>

          <div className="ec-modules">
            {MODULES.map((m) => (
              <button
                type="button"
                key={m.code}
                className={`ec-module tone-${m.tone}`}
                onClick={() => navigate('/product')}
              >
                <span className="ec-module-icon">
                  <img src={m.icon} alt={m.name} className="ec-module-img" />
                </span>
                <span className="ec-module-text">
                  <small>{m.code}</small>
                  {m.name}
                </span>
              </button>
            ))}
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
                    <span className="ec-live-icon"><ItemIcon size={15} /></span>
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
