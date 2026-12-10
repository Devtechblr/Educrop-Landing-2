import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Shield, Workflow, Plug, Users, Sliders, Rocket, Globe, Leaf, ChevronDown, Menu, X, CheckCircle, UserCheck, Code, ArrowRight, Layers, Clock } from 'lucide-react';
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
import aboutCtaScreen from '../assets/images/phones/app-screen-teacher.png';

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

const VISION_ITEMS = [
  {
    title: 'The Autonomous Campus',
    Icon: Rocket,
    text: 'We envision a future where administrative tasks are invisible, powered by ethical AI that predicts needs before they become hurdles.',
  },
  {
    title: 'Global Standards',
    Icon: Globe,
    text: 'Setting the benchmark for how educational data is stored and shared globally, ensuring student mobility is never hindered by red tape.',
  },
  {
    title: 'Sustainability through Efficiency',
    Icon: Leaf,
    text: 'Reducing the physical footprint of institutions by digitizing every legacy paper trail, from visitor logs to academic transcripts.',
  },
];

const About = () => {
  const [activeBrand, setActiveBrand] = useState('educrop');
  const [activeVision, setActiveVision] = useState(0);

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

          {/* Vision content */}
          <div className="vs-left">

            {/* Heading + underline */}
            <h2 className="vs-heading">Our Vision</h2>
            <div className="vs-underline" aria-hidden="true" />

            {/* Feature cards */}
            <div className="vs-stack">
              {VISION_ITEMS.map((item, i) => {
                const Icon = item.Icon;
                const isOpen = activeVision === i;
                return (
                  <div
                    key={item.title}
                    data-open={isOpen ? 'true' : 'false'}
                    className={`vs-feature reveal-on-scroll stagger-${i + 1}`}
                  >
                    <button
                      type="button"
                      className="vs-feature-head"
                      onClick={() => setActiveVision((prev) => (prev === i ? null : i))}
                      aria-expanded={isOpen}
                    >
                      <span className="vs-icon-circle" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <span className="vs-feature-title">{item.title}</span>
                      <ChevronDown size={18} className="vs-chevron" aria-hidden="true" />
                    </button>
                    <div className="vs-feature-body">
                      <div className="vs-feature-collapse">
                        <p>{item.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reused mobile screen mockup from the About page CTA */}
          <div className="vs-right">
            <div className="vs-phone-wrap">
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
