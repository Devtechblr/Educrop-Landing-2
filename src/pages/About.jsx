import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Shield, Workflow, Plug, Users, Sliders, Rocket, Globe, Leaf, Menu, X, CheckCircle, UserCheck, Code, ArrowRight, Layers, Clock } from 'lucide-react';
import './About.css';
import educropLogoMark from '../assets/images/educrop-id-transparent.png';
import devCreationsLogo from '../assets/images/dev-creations-id-transparent.png';
import visionCampus from '../assets/images/vision_campus.png';
import { useScrollReveal } from '../hooks/useScrollReveal';
import LandingFooter from '../components/LandingFooter';
import Header from '../components/Header';
import AboutHeroPhones from '../components/AboutHeroPhones';
// three.js is large, so the 3D lanyard loads on demand instead of in the main bundle
const Lanyard = lazy(() => import('../components/Lanyard'));
import TechStackSection from '../components/TechStackSection';
import aboutCtaScreen from '../assets/images/phones/app-screen-teacher.png';
import iconApple from '../assets/images/icon-apple.png';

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
              <h1 className="hero-heading stagger-1">
                <span className="hero-heading-prefix">All-in-One</span> <span className="hero-highlight">Education</span><br />
                <span className="hero-heading-main">Management Platform</span>
              </h1>

              <p className="hero-description stagger-2">
                Bring academics, fee automation, visitor security, and transport tracking together into one seamless operating system designed to elevate institutional excellence.
              </p>

              <div className="hero-button-group stagger-3">
                <button
                  className="btn-learn-more"
                  onClick={() => {
                    const section = document.querySelector('.who-we-are-section');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Who we are <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="hero-phone-showcase">
              <AboutHeroPhones />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className={`who-we-are-section ${activeBrand === 'dev-creations' ? 'theme-dev-creations' : 'theme-educrop'}`} style={{ padding: '6.5rem 0 6rem' }}>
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
            <h2 className="who-we-are-heading reveal-on-scroll" style={{ marginBottom: '2.2rem', lineHeight: 1.25 }}>
              Who <span className="who-we-are-blue">We Are</span>
            </h2>

            {/* Description Paragraph 1 */}
            <p className="who-we-are-desc reveal-on-scroll stagger-1" style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '2rem' }}>
              <strong className="brand-dev-creations">Dev Creations & Solutions</strong> is a technology company that builds websites, business software, and digital brands. We focus on creating simple and effective solutions for modern businesses.
            </p>

            {/* Description Paragraph 2 */}
            <p className="who-we-are-desc reveal-on-scroll stagger-2" style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: '2rem' }}>
              We are the proud parent company behind <strong className="brand-educrop">EduCrop</strong>, which is our flagship product. EduCrop is a powerful educational software designed specifically to help schools and colleges manage everything digitally.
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
                  <Rocket size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>The Autonomous Campus</h3>
                  <p>We envision a future where administrative tasks are invisible, powered by ethical AI that predicts needs before they become hurdles.</p>
                </div>
              </div>

              <div className="vs-feature reveal-on-scroll stagger-2">
                <div className="vs-icon-circle">
                  <Globe size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>Global Standards</h3>
                  <p>Setting the benchmark for how educational data is stored and shared globally, ensuring student mobility is never hindered by red tape.</p>
                </div>
              </div>

              <div className="vs-feature reveal-on-scroll stagger-3">
                <div className="vs-icon-circle">
                  <Leaf size={20} />
                </div>
                <div className="vs-feature-body">
                  <h3>Sustainability through Efficiency</h3>
                  <p>Reducing the physical footprint of institutions by digitizing every legacy paper trail, from visitor logs to academic transcripts.</p>
                </div>
              </div>

            </div>
          </div>

          {/* ───── RIGHT COLUMN ───── */}
          <div className="vs-right reveal-on-scroll stagger-2">
            <div className="vs-img-wrap" style={{ background: 'transparent', boxShadow: 'none', border: 'none', overflow: 'visible' }}>

              {/* Students & Phone Mockup */}
              <img
                src={visionCampus}
                alt="Students using EduCrop educational platform"
                className="vs-img"
              />

            </div>
          </div>

        </div>
      </section>


      {/* ── Visual Reference Exact CTA Section ── */}
      <section id="app-cta" className="about-exact-cta-section reveal-on-scroll">
        <div className="about-exact-cta-container">
          <div className="about-exact-cta-card">
            {/* Ambient Circular Aura Behind Phone */}
            <div className="about-exact-cta-halo" aria-hidden="true" />

            {/* Left Column: Heading, Subtitle & Store Badges */}
            <div className="about-exact-cta-content">
              <h2 className="about-exact-cta-title">
                EduCrop, <span className="about-exact-cta-italic">your partner</span><br />
                in campus management.
              </h2>

              <p className="about-exact-cta-desc">
                Empower teachers, connect parents, and manage complete school operations seamlessly from anywhere with our all-in-one mobile app.
              </p>

              <div className="about-exact-cta-stores">
                {/* Google Play Button */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.Educrop.printerwrapper"
                  className="store-badge-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download EduCrop on Google Play"
                >
                  <div className="store-badge-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M3.6 1.8L13.8 12 3.6 22.2C3.2 21.8 3 21.2 3 20.4V3.6C3 2.8 3.2 2.2 3.6 1.8Z" fill="#2196F3" />
                      <path d="M17.2 8.6L13.8 12 3.6 1.8C4.1 1.4 4.8 1.4 5.5 1.8L17.2 8.6Z" fill="#4CAF50" />
                      <path d="M17.2 15.4L5.5 22.2C4.8 22.6 4.1 22.6 3.6 22.2L13.8 12 17.2 15.4Z" fill="#F44336" />
                      <path d="M20.6 10.6L17.2 8.6 13.8 12 17.2 15.4 20.6 13.4C21.7 12.8 21.7 11.2 20.6 10.6Z" fill="#FFEB3B" />
                    </svg>
                  </div>
                  <div className="store-badge-labels">
                    <span className="store-badge-sub">GET IT ON</span>
                    <span className="store-badge-main">Google Play</span>
                  </div>
                </a>

                {/* Web App Button */}
                <a
                  href="https://org.educrop.com"
                  className="store-badge-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download on the Web App"
                >
                  <div className="store-badge-icon">
                    <img src={iconApple} alt="Apple App Store" className="store-apple-logo-img" />
                  </div>
                  <div className="store-badge-labels">
                    <span className="store-badge-sub">Download on the</span>
                    <span className="store-badge-main">Web App</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Realistic iPhone Mockup */}
            <div className="about-exact-cta-phone-wrap">
              <div className="about-exact-phone-chassis">
                <div className="about-exact-phone-screen">
                  <img
                    src={aboutCtaScreen}
                    alt="EduCrop Mobile Application"
                    className="about-phone-screenshot-img"
                  />
                </div>
              </div>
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
