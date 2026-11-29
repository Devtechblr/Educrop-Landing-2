import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Menu, X, Shield, Check, Network, Sparkles, Users, Globe, GraduationCap, BookOpen, Award, School, Brain, ChevronDown, Compass, ArrowRight, ArrowUpRight, Bus, CreditCard, FileText, Bell, Calendar, ShieldCheck, Boxes } from 'lucide-react';
import LandingFooter from '../components/LandingFooter';
import Header from '../components/Header';
import TiltCard from '../components/TiltCard';
import schoolHeroImg from '../assets/images/school-hero-indian.png';
import heroVideo1 from '../assets/videos/hero-1.mp4';
import heroVideo2 from '../assets/videos/hero-2.mp4';
import heroVideo3 from '../assets/videos/hero-3.mp4';
import googlePlayIcon from '../assets/images/google-play.png';
import floatingGradcapImg from '../assets/images/floating-gradcap.png';
import floatingBookImg from '../assets/images/floating-book.png';
import floatingBackpackImg from '../assets/images/floating-backpack.png';
import floatingTrophyImg from '../assets/images/floating-trophy.png';
import floatingDiplomaImg from '../assets/images/floating-diploma.png';
import floatingGlobeImg from '../assets/images/floating-globe.png';
import mobileFrameImg from '../assets/images/mobile-frame.png';
import educropAppQr from '../assets/images/educrop-app-qr-exact.jpg';
import tileCalendarImg from '../assets/images/tile-calendar.png';
import educropLogoMark from '../assets/images/educrop-logo-mark.png';
import tileTagImg from '../assets/images/tile-tag.png';
import tileCardsImg from '../assets/images/tile-cards.png';
import icon3dVms from '../assets/images/icon-3d-vms.png';
import icon3dRms from '../assets/images/icon-3d-rms.png';
import icon3dAms from '../assets/images/icon-3d-ams.png';
import icon3dTms from '../assets/images/icon-3d-tms.png';
import iconApple from '../assets/images/icon-apple.png';
import './Homepage.css';

const HERO_VIDEOS = [heroVideo1, heroVideo2, heroVideo3];

const Homepage = ({ onLoginClick }) => {
  const navigate = useNavigate();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videoRefs = useRef([]);
  const impactRef = useRef(null);
  const [isImpactVisible, setIsImpactVisible] = useState(false);
  const [isPhoneVisible, setIsPhoneVisible] = useState(false);
  const [isAppDownloadVisible, setIsAppDownloadVisible] = useState(false);
  const [isEcosystemVisible, setIsEcosystemVisible] = useState(false);
  const gridRef = useRef(null);
  const appDownloadRef = useRef(null);
  const ecosystemRef = useRef(null);

  useEffect(() => {
    // Enable standard page scrolling for the landing page
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';

    return () => {
      // Restore the dashboard's viewport layout styling when leaving
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Section 2 (Impact)
      if (scrollY > 50) {
        setIsImpactVisible(true);
      } else {
        setIsImpactVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Trigger Zomato phone rise when user reaches this section
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // As soon as user arrives at section (30% in view)
        if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
          setIsPhoneVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          // Reset when scrolled back above
          setIsPhoneVisible(false);
        }
      },
      {
        threshold: [0, 0.3, 0.6]
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  // IntersectionObserver for Ecosystem Suite Cards Smooth Reveal Animation
  useEffect(() => {
    const el = ecosystemRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          setIsEcosystemVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setIsEcosystemVisible(false);
        }
      },
      {
        threshold: [0, 0.15, 0.35]
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  // IntersectionObserver for Download App Banner Scroll-Rise Animation (Exact Zomato Spec)
  useEffect(() => {
    const el = appDownloadRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          setIsAppDownloadVisible(true);
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setIsAppDownloadVisible(false);
        }
      },
      {
        threshold: [0, 0.25, 0.5]
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    HERO_VIDEOS.forEach((_, idx) => {
      const video = videoRefs.current[idx];
      if (!video) return;

      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;

      if (idx === currentVideoIndex) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.warn(`Hero video ${idx + 1} play prevented:`, err);
          });
        }
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [currentVideoIndex]);

  // Auto-correct watchdog: Ensure video never remains paused
  useEffect(() => {
    const autoResumeVideo = () => {
      const activeVideo = videoRefs.current[currentVideoIndex];
      if (activeVideo && activeVideo.paused && !document.hidden) {
        activeVideo.play().catch(() => {});
      }
    };

    // Watchdog interval to check every 800ms
    const interval = setInterval(autoResumeVideo, 800);

    const handleVisibility = () => {
      if (!document.hidden) {
        autoResumeVideo();
      }
    };

    window.addEventListener('focus', autoResumeVideo);
    window.addEventListener('scroll', autoResumeVideo, { passive: true });
    window.addEventListener('click', autoResumeVideo, { passive: true });
    window.addEventListener('touchstart', autoResumeVideo, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', autoResumeVideo);
      window.removeEventListener('scroll', autoResumeVideo);
      window.removeEventListener('click', autoResumeVideo);
      window.removeEventListener('touchstart', autoResumeVideo);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [currentVideoIndex]);

  const handleVideoEnded = (idx) => {
    if (idx === currentVideoIndex) {
      setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % HERO_VIDEOS.length);
    }
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById('impact') || document.getElementById('product');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <main
        className="landing-hero"
        id="home"
      >
        {/* Fallback Poster Background */}
        <img
          className="hero-bg-fallback"
          src={schoolHeroImg}
          alt="Indian Classroom Education"
        />

        {/* Sequential Background Videos with Auto-Correct & Never-Pause Protection */}
        {HERO_VIDEOS.map((src, idx) => (
          <video
            key={idx}
            ref={(el) => {
              if (el) {
                el.defaultMuted = true;
                el.muted = true;
                el.playsInline = true;
              }
              videoRefs.current[idx] = el;
            }}
            className={`hero-bg-video ${idx === currentVideoIndex ? 'active' : ''}`}
            src={src}
            muted
            playsInline
            autoPlay
            preload="auto"
            onPause={(e) => {
              // Keep the active background video playing if playback is interrupted.
              if (idx === currentVideoIndex && !e.target.ended && !document.hidden) {
                e.target.play().catch(() => {});
              }
            }}
            onEnded={() => handleVideoEnded(idx)}
            onError={() => handleVideoEnded(idx)}
          />
        ))}

        {/* Bottom Half Dark Gradient Overlay */}
        <div className="hero-bottom-scrim"></div>

        {/* Zomato-Style Centered Hero Content */}
        <div className="zomato-hero-content">
          <div className="zomato-hero-logo">Educrop</div>
          <h1 className="zomato-hero-title">
            Education Management App
          </h1>
          <p className="zomato-hero-subtitle">
            Experience smart &amp; easy institutional operations<br />on the Educrop app
          </p>

          <div className="zomato-hero-badges">
            <a
              href="https://play.google.com/store/apps/details?id=com.Educrop.printerwrapper"
              target="_blank"
              rel="noopener noreferrer"
              className="zomato-store-badge"
            >
              <img
                src={googlePlayIcon}
                alt="Google Play"
                className="zomato-badge-icon"
                width="21"
                height="21"
              />
              <div className="zomato-badge-text">
                <span className="zomato-badge-sub">GET IT ON</span>
                <span className="zomato-badge-main">Google Play</span>
              </div>
            </a>

            <button
              type="button"
              className="zomato-explore-btn"
              onClick={handleScrollDown}
              aria-label="Explore EduCrop platform"
            >
              <Compass size={18} className="zomato-explore-icon" />
              <span>Explore</span>
              <ArrowRight size={14} className="zomato-explore-arrow" />
            </button>
          </div>

          {/* Scroll Down Indicator */}
          <button className="zomato-scroll-down" onClick={handleScrollDown} aria-label="Scroll down">
            <span>Scroll down</span>
            <ChevronDown size={15} className="zomato-chevron-bounce" />
          </button>
        </div>
      </main>

      {/* Section 2: Zomato-Style Impact & Mission Section */}
      <section 
        className={`zomato-impact-section ${isImpactVisible ? 'is-visible' : ''}`} 
        id="impact"
        ref={impactRef}
      >
        {/* Ethereal Atmospheric Background Light Auras */}
        <div className="zomato-aura-mesh" aria-hidden="true">
          <div className="aura-blob aura-center"></div>
          <div className="aura-blob aura-left"></div>
          <div className="aura-blob aura-right"></div>
        </div>

        {/* Decorative Floating Curve Line Art (SVG) with Gradients */}
        <svg className="zomato-impact-lines" viewBox="0 0 1440 680" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="artCurveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="artCurveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.3" />
              <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M -40,210 C 130,50 240,340 100,530 C -30,710 160,680 320,600 C 530,490 430,170 610,105 C 800,35 880,310 1020,195 C 1170,85 1280,35 1420,140 C 1540,230 1570,410 1440,560 C 1310,720 1130,620 1250,440"
            stroke="url(#artCurveGrad1)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 1240,-25 C 1370,80 1470,205 1360,420 C 1260,630 1050,730 910,570 C 810,460 920,285 1110,235 C 1290,185 1420,380 1480,550"
            stroke="url(#artCurveGrad2)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 60,250 C 220,110 320,270 205,445 C 95,600 25,380 170,275"
            stroke="url(#artCurveGrad1)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        {/* Floating 3D Graphic Elements (6 Items - Zomato side fly-in) */}
        {/* Left Side: 3 items gliding in from -500px */}
        <div className="zomato-float-item item-top-left from-left">
          <div className="zomato-float-inner">
            <img src={floatingGradcapImg} alt="Graduation Excellence" />
          </div>
        </div>
        <div className="zomato-float-item item-mid-left from-left">
          <div className="zomato-float-inner">
            <img src={floatingBookImg} alt="Digital Learning" />
          </div>
        </div>
        <div className="zomato-float-item item-bottom-left from-left">
          <div className="zomato-float-inner">
            <img src={floatingDiplomaImg} alt="Academic Certification" />
          </div>
        </div>

        {/* Right Side: 3 items gliding in from +500px */}
        <div className="zomato-float-item item-top-right from-right">
          <div className="zomato-float-inner">
            <img src={floatingTrophyImg} alt="Institutional Achievement" />
          </div>
        </div>
        <div className="zomato-float-item item-mid-right from-right">
          <div className="zomato-float-inner">
            <img src={floatingGlobeImg} alt="Global Standards" />
          </div>
        </div>
        <div className="zomato-float-item item-bottom-right from-right">
          <div className="zomato-float-inner">
            <img src={floatingBackpackImg} alt="Campus Life" />
          </div>
        </div>

        {/* Floating Micro-Accents & Sparkles */}
        <span className="art-sparkle sparkle-1">✦</span>
        <span className="art-sparkle sparkle-2">✧</span>
        <span className="art-sparkle sparkle-3">✦</span>
        <span className="art-sparkle sparkle-4">✧</span>

        <div className="zomato-accent accent-leaf-top">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#38bdf8" opacity="0.85">
            <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 1.8 6.6 4.6 8.4C5.4 17.5 7.5 13 12 11c4.5 2 6.6 6.5 5.4 9.4 2.8-1.8 4.6-4.9 4.6-8.4 0-5.5-4.5-10-10-10z" />
          </svg>
        </div>
        <div className="zomato-accent accent-berry-left">
          <span className="accent-dot-blue"></span>
        </div>
        <div className="zomato-accent accent-berry-right">
          <span className="accent-dot-blue"></span>
        </div>

        {/* Central Artwork Statement */}
        <div className="zomato-impact-body">
          <h2 className="zomato-impact-headline">
            <span className="headline-main-serif">Better Management</span>
            <span className="headline-script-flourish">for every institution</span>
          </h2>

          <p className="zomato-impact-subtext">
            We empower educational institutes across India with smart campus automation, student records, and seamless institutional excellence.
          </p>

          <div className="zomato-impact-btn-wrap">
            <button
              type="button"
              className="zomato-impact-explore-btn"
              onClick={() => navigate('/product')}
              aria-label="Explore EduCrop platform"
            >
              <span>Explore Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: What's Waiting for You on the App (Exact Zomato Production Architecture) */}
      <section
        className="zomato-app-showcase-section"
        id="app-features"
      >
        <div className="app-showcase-header">
          <h2 className="app-showcase-title">
            What’s waiting for you <br />on the app?
          </h2>
          <p className="app-showcase-subtitle">
            Our app is packed with features that enable institutions to experience seamless campus management like never before
          </p>
        </div>

        {/* Feature Grid with Exact Zomato 6-col 2-row Aspect 3/1 */}
        <div className="zomato-stage-container">
          <div ref={gridRef} className="zomato-stage-grid">

            {/* Left Cluster (Cols 1-2, Rows 1-2) */}
            <div className="zomato-cluster-left">
              {/* Smart Attendance (Top Left) */}
              <div className="zomato-card card-healthy">
                <div className="zomato-card-img-wrap">
                  <img src={floatingGradcapImg} alt="Smart Attendance" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Smart<br />Attendance</div>
              </div>

              {/* Class Timetable (Top Right) */}
              <div className="zomato-card card-veg">
                <div className="zomato-card-img-wrap">
                  <img src={tileCalendarImg} alt="Class Timetable" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Class<br />Timetable</div>
              </div>

              {/* Exams & Grades (Bottom Left) */}
              <div className="zomato-card card-party">
                <div className="zomato-card-img-wrap">
                  <img src={floatingTrophyImg} alt="Exams & Grades" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Exams &<br />Grades</div>
              </div>

              {/* Assignments (Bottom Right) */}
              <div className="zomato-card card-gift">
                <div className="zomato-card-img-wrap">
                  <img src={floatingBookImg} alt="Assignments" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Assignments</div>
              </div>
            </div>

            {/* Center Phone Column (Cols 3-4, Rows 1-2) */}
            <div className="zomato-phone-column">
              <div className={`zomato-phone-assembly ${isPhoneVisible ? 'is-risen' : ''}`}>
                {/* Phone Frame */}
                <div className="zomato-phone-frame-wrap">
                  <img src={mobileFrameImg} alt="EduCrop App Frame" className="zomato-phone-frame" />
                </div>

                {/* Card seated inside Phone screen */}
                <div className="zomato-phone-inner-card-box">
                  <div className="zomato-card card-educrop">
                    <div className="zomato-card-img-wrap">
                      <img src={educropLogoMark} alt="EduCrop" className="zomato-3d-asset educrop-center-asset" />
                    </div>
                    <div className="zomato-card-label educrop-center-label">Educrop</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Cluster (Cols 5-6, Rows 1-2) */}
            <div className="zomato-cluster-right">
              {/* Bus Tracking (Top Left) */}
              <div className="zomato-card card-gourmet">
                <div className="zomato-card-img-wrap">
                  <img src={icon3dTms} alt="Bus Tracking" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Bus<br />Tracking</div>
              </div>

              {/* Fee Portal (Top Right) */}
              <div className="zomato-card card-offers">
                <div className="zomato-card-img-wrap">
                  <img src={tileTagImg} alt="Fee Portal" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Fee<br />Portal</div>
              </div>

              {/* Daily Homework (Bottom Left) */}
              <div className="zomato-card card-train">
                <div className="zomato-card-img-wrap">
                  <img src={floatingBackpackImg} alt="Daily Homework" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Daily<br />Homework</div>
              </div>

              {/* Parent Connect (Bottom Right) */}
              <div className="zomato-card card-collections">
                <div className="zomato-card-img-wrap">
                  <img src={tileCardsImg} alt="Parent Connect" className="zomato-3d-asset" />
                </div>
                <div className="zomato-card-label">Parent<br />Connect</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Ecosystem Section (Zomato Eternal 4-App Suite Architecture for EduCrop) */}
      <section className="zomato-ecosystem-section" id="ecosystem" ref={ecosystemRef}>
        <div className="zomato-ecosystem-container">
          
          {/* Header */}
          <div className="zomato-ecosystem-header">
            <h2 className="zomato-ecosystem-title">Educrop</h2>
            <div className="zomato-ecosystem-subtitle">
              <span>POWERING INDIA’S LEADING INSTITUTIONS</span>
            </div>
          </div>

          {/* 4-Card Symmetrical Grid */}
          <div className={`zomato-ecosystem-grid ${isEcosystemVisible ? 'is-visible' : ''}`}>
            
            {/* VMS Card */}
            <TiltCard className="ecosystem-card card-vms" onClick={() => navigate('/product?module=vms')}>
              <div className="ecosystem-visual-canvas">
                <img src={icon3dVms} alt="VMS 3D Icon" className="ecosystem-3d-img img-vms" />
                <div className="ecosystem-ground-shadow" />
              </div>
              <div className="ecosystem-card-info">
                <span className="ecosystem-card-code code-vms">VMS</span>
                <h3 className="ecosystem-card-title">Visitor Management</h3>
                <p className="ecosystem-card-desc">
                  Visitor ID scanning, QR check-in, digital watchlists &amp; entry/exit records
                </p>
              </div>
              <div className="ecosystem-card-link">
                <span>Check it out</span>
                <span className="ecosystem-arrow">▸</span>
              </div>
            </TiltCard>

            {/* RMS Card */}
            <TiltCard className="ecosystem-card card-rms" onClick={() => navigate('/product?module=rms')}>
              <div className="ecosystem-visual-canvas">
                <img src={icon3dRms} alt="RMS 3D Icon" className="ecosystem-3d-img img-rms" />
                <div className="ecosystem-ground-shadow" />
              </div>
              <div className="ecosystem-card-info">
                <span className="ecosystem-card-code code-rms">RMS</span>
                <h3 className="ecosystem-card-title">Receipt Management</h3>
                <p className="ecosystem-card-desc">
                  Fee receipts and payments, staff payroll &amp; financial reports
                </p>
              </div>
              <div className="ecosystem-card-link">
                <span>Check it out</span>
                <span className="ecosystem-arrow">▸</span>
              </div>
            </TiltCard>

            {/* AMS Card */}
            <TiltCard className="ecosystem-card card-ams" onClick={() => navigate('/product?module=ams')}>
              <div className="ecosystem-visual-canvas">
                <img src={icon3dAms} alt="AMS 3D Icon" className="ecosystem-3d-img img-ams" />
                <div className="ecosystem-ground-shadow" />
              </div>
              <div className="ecosystem-card-info">
                <span className="ecosystem-card-code code-ams">AMS</span>
                <h3 className="ecosystem-card-title">Academic Management</h3>
                <p className="ecosystem-card-desc">
                  Attendance, leave, results &amp; gradebooks, curriculum and exams
                </p>
              </div>
              <div className="ecosystem-card-link">
                <span>Check it out</span>
                <span className="ecosystem-arrow">▸</span>
              </div>
            </TiltCard>

            {/* TMS Card */}
            <TiltCard className="ecosystem-card card-tms" onClick={() => navigate('/product?module=tms')}>
              <div className="ecosystem-visual-canvas">
                <img src={icon3dTms} alt="TMS 3D Icon" className="ecosystem-3d-img img-tms" />
                <div className="ecosystem-ground-shadow" />
              </div>
              <div className="ecosystem-card-info">
                <span className="ecosystem-card-code code-tms">TMS</span>
                <h3 className="ecosystem-card-title">Transport Management</h3>
                <p className="ecosystem-card-desc">
                  Live bus tracking, route planning, transport attendance &amp; parent alerts
                </p>
              </div>
              <div className="ecosystem-card-link">
                <span>Check it out</span>
                <span className="ecosystem-arrow">▸</span>
              </div>
            </TiltCard>

          </div>

        </div>
      </section>

      {/* Section 4: Download The App Banner (Zomato Exact Architecture for EduCrop) */}
      <section className="app-download-section" id="download-app" ref={appDownloadRef}>
        <div className="app-download-outer-card">
          <div className="app-download-inner-card">

            {/* Concentric Rings (Exact Zomato hs component) */}
            <div className="app-download-rings-container">
              <div className="zomato-ring-1">
                <div className="zomato-ring-2">
                  <div className="zomato-ring-3" />
                </div>
              </div>
            </div>

            {/* Left Column: Heading, Subtitle & Store Badges */}
            <div className="app-download-text-col">
              <h2 className="app-download-title">Download the app now!</h2>
              <p className="app-download-desc">
                Experience seamless campus management <br className="hidden sm:inline" />only on the Educrop app
              </p>

              <div className="app-download-stores">
                {/* Google Play Button */}
                <a
                  href="https://play.google.com/store/apps/details?id=com.Educrop.printerwrapper"
                  className="store-badge-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Download for Android"
                >
                  <div className="store-badge-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M3.6 1.8L13.8 12 3.6 22.2C3.2 21.8 3 21.2 3 20.4V3.6C3 2.8 3.2 2.2 3.6 1.8Z" fill="#2196F3"/>
                      <path d="M17.2 8.6L13.8 12 3.6 1.8C4.1 1.4 4.8 1.4 5.5 1.8L17.2 8.6Z" fill="#4CAF50"/>
                      <path d="M17.2 15.4L5.5 22.2C4.8 22.6 4.1 22.6 3.6 22.2L13.8 12 17.2 15.4Z" fill="#F44336"/>
                      <path d="M20.6 10.6L17.2 8.6 13.8 12 17.2 15.4 20.6 13.4C21.7 12.8 21.7 11.2 20.6 10.6Z" fill="#FFEB3B"/>
                    </svg>
                  </div>
                  <div className="store-badge-labels">
                    <span className="store-badge-sub">GET IT ON</span>
                    <span className="store-badge-main">Google Play</span>
                  </div>
                </a>

                {/* App Store Button */}
                <a
                  href="https://org.educrop.com"
                  className="store-badge-btn"
                  title="Download for iOS"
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

            {/* Right Column: Phone Mockup with Exact Zomato scroll-rise animation */}
            <div className={`app-download-phone-assembly ${isAppDownloadVisible ? 'is-risen' : ''}`}>
              <div className="app-download-phone-img-wrap">
                <img src={mobileFrameImg} alt="EduCrop App Mobile" className="app-download-phone-frame" />
              </div>

              {/* Inside Phone Screen Content (Exact Zomato Positioning) */}
              <div className="app-download-screen-content">
                <div className="app-download-qr-text">
                  Scan the QR code to<br />download the app
                </div>
                <div className="app-download-qr-box">
                  <img src={educropAppQr} alt="Scan QR code to download EduCrop app" className="app-download-qr-img" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 5: Footer */}
      <LandingFooter />
    </div>
  );
};

export default Homepage;
