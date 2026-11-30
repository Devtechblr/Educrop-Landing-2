import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Shield, Workflow, Plug, Users, Sliders, Leaf, Menu, X, CheckCircle, UserCheck, Code, ArrowRight, Layers, Clock, Bell, BookOpen, Receipt, Bus, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './About.css';
import educropLogoMark from '../assets/images/educrop-id-transparent.png';
import devCreationsLogo from '../assets/images/dev-creations-id-transparent.png';
import { useScrollReveal } from '../hooks/useScrollReveal';
import LandingFooter from '../components/LandingFooter';
import Header from '../components/Header';
import AboutHeroPhones from '../components/AboutHeroPhones';
// three.js is large, so the 3D lanyard loads on demand instead of in the main bundle
const Lanyard = lazy(() => import('../components/Lanyard'));
import TechStackSection from '../components/TechStackSection';
import educropEmblem from '../assets/images/educrop-emblem.png';
import icon3dAms from '../assets/images/icon-3d-ams.png';
import icon3dRms from '../assets/images/icon-3d-rms.png';
import icon3dTms from '../assets/images/icon-3d-tms.png';
import icon3dVms from '../assets/images/icon-3d-vms.png';

const HERO_STATS = [
  { value: '7 days', label: 'To go live' },
  { value: '4-in-1', label: 'Modules, one app' },
  { value: '99.9%', label: 'Uptime' },
];

const HERO_MODULES = [
  { code: 'AMS', name: 'Academics', icon: BookOpen },
  { code: 'RMS', name: 'Fees', icon: Receipt },
  { code: 'TMS', name: 'Transport', icon: Bus },
  { code: 'VMS', name: 'Visitors', icon: ShieldCheck },
];

const VISION_MODULES = [
  { label: 'Academics', icon: icon3dAms },
  { label: 'Fees', icon: icon3dRms },
  { label: 'Transport', icon: icon3dTms },
  { label: 'Visitors', icon: icon3dVms },
];

const AnimatedNumber = ({ end, duration = 1500, delay = 0, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);

  useEffect(() => {
    let animationFrame;
    let delayTimeout;
    let startTime = null;

    // Premium cubic ease-out curve for fast start and smooth deceleration
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const currentVal = Math.round(easeOutCubic(progress) * end);

      setCount(currentVal);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    const targetElement = nodeRef.current?.closest('.about-stat-card') || nodeRef.current;
    if (!targetElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          if (animationFrame) cancelAnimationFrame(animationFrame);
          if (delayTimeout) clearTimeout(delayTimeout);
          startTime = null;
          setCount(0);

          if (delay > 0) {
            delayTimeout = setTimeout(() => {
              animationFrame = requestAnimationFrame(animate);
            }, delay);
          } else {
            animationFrame = requestAnimationFrame(animate);
          }
        } else {
          // Reset count to 0 when section scrolls out of view so it restarts from 0 when re-entering view
          if (animationFrame) cancelAnimationFrame(animationFrame);
          if (delayTimeout) clearTimeout(delayTimeout);
          setCount(0);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(targetElement);

    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (delayTimeout) clearTimeout(delayTimeout);
    };
  }, [end, duration, delay]);

  return (
    <span ref={nodeRef} className="animated-num-wrap">
      <span className="num-digits" style={{ fontVariantNumeric: 'tabular-nums' }}>{count}</span>
      {suffix && <span className="num-suffix">{suffix}</span>}
    </span>
  );
};

const About = () => {
  const [activeBrand, setActiveBrand] = useState('educrop');

  useScrollReveal();

  useEffect(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-card reveal-on-scroll">
            <div className="hero-glass-panel">
              <span className="ah-badge">
                <span className="ah-badge-dot" aria-hidden="true" />
                Made in Bengaluru for schools across India
              </span>

              <h1 className="hero-heading stagger-1">
                <span className="hero-heading-prefix">All-in-One</span> <span className="hero-highlight">Education</span><br />
                <span className="hero-heading-main">Management Platform</span>
              </h1>

              <p className="hero-description stagger-2">
                EduCrop brings academics, fees, transport and visitor safety into one easy app — so principals, teachers and parents finally work from the same page.
              </p>

              <div className="hero-button-group stagger-3">
                <Link to="/contact" className="btn-learn-more">
                  Book a demo <ArrowRight size={18} />
                </Link>
                <button
                  type="button"
                  className="ah-btn-ghost"
                  onClick={() => {
                    const section = document.querySelector('.who-we-are-section');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Who we are
                </button>
              </div>

              <div className="ah-extras">
                <dl className="ah-stats">
                  {HERO_STATS.map((s) => (
                    <div key={s.label} className="ah-stat">
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="ah-modules" aria-label="EduCrop modules">
                  {HERO_MODULES.map((m) => {
                    const ModIcon = m.icon;
                    return (
                      <li key={m.code} className="ah-module">
                        <ModIcon size={14} aria-hidden="true" />
                        <span><b>{m.code}</b> {m.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="hero-phone-showcase">
              <AboutHeroPhones />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className={`who-we-are-section ${activeBrand === 'dev-creations' ? 'theme-dev-creations' : 'theme-educrop'}`}>
        {/* Hardware-accelerated dual gradient background crossfade layers */}
        <div className="who-we-are-bg-layer bg-blue" aria-hidden="true">
          <div className="who-we-are-orb orb-blue-1" />
          <div className="who-we-are-orb orb-blue-2" />
        </div>
        <div className="who-we-are-bg-layer bg-orange" aria-hidden="true">
          <div className="who-we-are-orb orb-orange-1" />
          <div className="who-we-are-orb orb-orange-2" />
        </div>

        <div className="who-we-are-container" style={{ gap: '5.5rem', maxWidth: '1360px' }}>
          <div className="who-we-are-text" style={{ maxWidth: '680px' }}>
            {/* Heading: Who We Are */}
            <h2 className="who-we-are-heading reveal-on-scroll" style={{ marginBottom: '1.5rem' }}>
              Who <span className="who-we-are-blue">We Are</span>
            </h2>

            {/* Description Paragraph 1 */}
            <p className="who-we-are-desc reveal-on-scroll stagger-1" style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '2rem' }}>
              <strong className="brand-dev-creations">Dev Creations & Solutions</strong> is a Bengaluru technology company that builds websites, business software and digital brands — simple, reliable products for businesses that want to grow.
            </p>

            {/* Description Paragraph 2 */}
            <p className="who-we-are-desc reveal-on-scroll stagger-2" style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '2rem' }}>
              <strong className="brand-educrop">EduCrop</strong> is our flagship product: a complete school management platform that helps schools and colleges run every department digitally, from the classroom to the front gate.
            </p>

            {/* Single Line Minimalist Stats Row */}
            <div className="stats-row reveal-on-scroll stagger-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.1rem', marginTop: '3rem', width: '100%' }}>
              <div className="about-stat-card">
                <h3 className="stat-number"><AnimatedNumber end={45} suffix="+" delay={0} /></h3>
                <span className="stat-label">Projects</span>
              </div>

              <div className="about-stat-card">
                <h3 className="stat-number"><AnimatedNumber end={50} suffix="+" delay={90} /></h3>
                <span className="stat-label">Trusted Clients</span>
              </div>

              <div className="about-stat-card">
                <h3 className="stat-number"><AnimatedNumber end={10} suffix="+" delay={180} /></h3>
                <span className="stat-label">Creative Domains</span>
              </div>

              <div className="about-stat-card">
                <h3 className="stat-number"><AnimatedNumber end={24} suffix="/7" delay={270} /></h3>
                <span className="stat-label">Support System</span>
              </div>
            </div>
          </div>

          <div className="who-we-are-image-wrapper reveal-on-scroll stagger-2">
            <Suspense fallback={<div className="who-we-are-lanyard" />}>
            <Lanyard
              className="who-we-are-lanyard"
              frontImage={educropLogoMark}
              backImage={devCreationsLogo}
              imageFit="contain"
              cardColor="#ffffff"
              orientation="portrait"
              finish="glossy"
              strapColor="#1363df"
              strapLength={0.36}
              size={0.62}
              breeze={0.1}
              onSideChange={(side) => setActiveBrand(side === 'back' ? 'dev-creations' : 'educrop')}
            />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Tools & Technologies Section */}
      <TechStackSection />

      {/* Our Vision Section */}
      <section className="vs-section">
        {/* Background blobs */}
        <div className="vs-blob vs-blob--l" aria-hidden="true" />
        <div className="vs-blob vs-blob--r" aria-hidden="true" />

        <div className="vs-card reveal-on-scroll">

          {/* ───── LEFT COLUMN ───── */}
          <div className="vs-left">

            {/* Heading + underline */}
            <h2 className="vs-heading">Our Vision</h2>
            <div className="vs-underline" aria-hidden="true" />

            {/* Feature cards */}
            <div className="vs-stack">

              <div className="vs-feature reveal-on-scroll stagger-1">
                <div className="vs-icon-circle">
                  <Leaf size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>A paperless campus</h3>
                  <p>Registers, receipts and visitor logbooks become digital records — searchable in seconds and never lost.</p>
                </div>
              </div>

              <div className="vs-feature reveal-on-scroll stagger-2">
                <div className="vs-icon-circle">
                  <Bell size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>Every parent in the loop</h3>
                  <p>Attendance, fees, bus locations and results reach parents the moment they happen — no missed notes, no phone chains.</p>
                </div>
              </div>

              <div className="vs-feature reveal-on-scroll stagger-3">
                <div className="vs-icon-circle">
                  <Clock size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>More time for teaching</h3>
                  <p>When routine admin runs itself, teachers and office staff win back hours every week to spend on students.</p>
                </div>
              </div>

            </div>
          </div>

          {/* ───── RIGHT COLUMN ───── */}
          <div className="vs-right vs-right--orbit reveal-on-scroll stagger-2">
            {/* Connected campus: every module orbiting one EduCrop core */}
            <div className="vs-orbit-panel" role="img" aria-label="EduCrop connects academics, fees, transport and visitor safety in one platform">
              <div className="vs-orbit-grid" aria-hidden="true" />
              <div className="vs-orbit-glow" aria-hidden="true" />

              <div className="vs-chip-row" aria-hidden="true">
                <div className="vs-chip">
                  <span className="vs-chip-icon vs-chip-icon--green"><CheckCircle size={15} /></span>
                  <span><strong>100% paperless</strong><small>From admission to report card</small></span>
                </div>
                <div className="vs-chip vs-chip--late">
                  <span className="vs-chip-icon vs-chip-icon--amber"><Bell size={15} /></span>
                  <span><strong>Parents notified</strong><small>The moment it happens</small></span>
                </div>
              </div>

              <div className="vs-orbit-stage" aria-hidden="true">
                <div className="vs-ring vs-ring--inner">
                  <span className="vs-ring-dot" />
                </div>

                <div className="vs-ring vs-ring--outer">
                  {VISION_MODULES.map((m, i) => (
                    <div key={m.label} className="vs-node" style={{ '--angle': `${i * 90 + 45}deg` }}>
                      <div className="vs-node-inner">
                        <div className="vs-node-bubble">
                          <img src={m.icon} alt="" />
                        </div>
                        <span className="vs-node-label">{m.label}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="vs-core">
                  <span className="vs-core-pulse" />
                  <span className="vs-core-pulse vs-core-pulse--late" />
                  <div className="vs-core-badge">
                    <img src={educropEmblem} alt="" />
                  </div>
                </div>
              </div>

              <p className="vs-orbit-caption">One platform. <span>Every corner of your campus.</span></p>
            </div>
          </div>

        </div>
      </section>


      {/* Footer */}
      <LandingFooter />
    </div>
  );
};

export default About;
