import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion as Motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import './ManagementSections.css';

/*
 * "Go live in 7 days" — Ascending editorial process curve matching the exact
 * composition: top-left copy + CTA, floating curved spline with soft shadow,
 * white rounded-square dot nodes, and giant watermark numerals behind each step.
 *
 * All node coordinates (x, y) match the SVG path on viewBox="0 0 1200 560":
 *   Node 1: (155, 405) -> left: 12.92%, top: 72.32%
 *   Node 2: (435, 318) -> left: 36.25%, top: 56.79%
 *   Node 3: (715, 205) -> left: 59.58%, top: 36.61%
 *   Node 4: (995, 102) -> left: 82.92%, top: 18.21%
 */
const STEPS = [
  {
    num: '1',
    when: 'Day 1',
    title: 'Live demo',
    text: 'A walkthrough for your management, tailored to your school’s size and workflows.',
    left: '12.92%',
    top: '72.32%',
  },
  {
    num: '2',
    when: 'Day 2–3',
    title: 'We move your data',
    text: 'Students, staff, classes and fee schedules imported from your spreadsheets or old software.',
    left: '36.25%',
    top: '56.79%',
  },
  {
    num: '3',
    when: 'Day 4–6',
    title: 'Staff training',
    text: 'On-site and online sessions for admin and teaching staff, so everyone is confident.',
    left: '59.58%',
    top: '36.61%',
  },
  {
    num: '4',
    when: 'Day 7',
    title: 'Go live',
    text: 'Parents get the app, and your team gets a dedicated account manager and 24/7 support.',
    left: '82.92%',
    top: '18.21%',
  },
];

const CURVE_PATH =
  'M 28 334 C 78 394, 115 405, 155 405 C 230 405, 315 318, 435 318 C 535 318, 615 205, 715 205 C 815 205, 895 102, 995 102 C 1042 102, 1072 104, 1098 106';

const EASE = [0.22, 1, 0.36, 1];

const GoLiveTimeline = () => {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const stepsRef = useRef(null);
  const stepRefs = useRef([]);
  const [railStyle, setRailStyle] = useState({ top: 20, height: 320 });
  const [stepThresholds, setStepThresholds] = useState([0, 0.33, 0.66, 0.98]);
  const [reachedCount, setReachedCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ['start 75%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const measureRail = () => {
      const items = stepRefs.current.filter(Boolean);
      if (items.length < 2) return;
      const firstY = items[0].offsetTop + 20;
      const lastY = items[items.length - 1].offsetTop + 20;
      const span = Math.max(1, lastY - firstY);
      setRailStyle({ top: firstY, height: span });
      setStepThresholds(
        items.map((el, idx) =>
          idx === 0 ? 0.015 : idx === items.length - 1 ? 0.97 : (el.offsetTop + 20 - firstY) / span - 0.015
        )
      );
    };

    measureRail();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureRail) : null;
    if (ro && stepsRef.current) ro.observe(stepsRef.current);
    window.addEventListener('resize', measureRail);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measureRail);
    };
  }, []);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    let nextCount = 0;
    for (let i = 0; i < stepThresholds.length; i += 1) {
      if (latest >= stepThresholds[i]) {
        nextCount = i + 1;
      }
    }
    setReachedCount((prev) => (prev === nextCount ? prev : nextCount));
  });

  return (
    <section className="ms-section ms-curve-section" id="go-live" aria-labelledby="ms-timeline-title">
      <div className="ms-curve-canvas">
        {/* Top-Right Soft Ambient Circle */}
        <div className="ms-curve-orb" aria-hidden="true" />

        {/* Top-Left Editorial Intro & CTA (Anchored inside top-left quadrant) */}
        <Motion.div
          className="ms-curve-head"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="ms-curve-eyebrow">SWITCHING IS EASY</span>
          <h2 id="ms-timeline-title" className="ms-curve-title">
            From registers to <span>live in 7 days</span>
          </h2>
          <p className="ms-curve-desc">
            No servers, no hardware, no disruption to classes. Most schools are fully onboarded
            within 3 to 7 working days.
          </p>
          <div className="ms-curve-actions">
            <button type="button" className="ms-curve-btn" onClick={() => navigate('/contact')}>
              Book your demo <ArrowRight size={16} />
            </button>
            <a
              className="ms-curve-wa"
              href="https://wa.me/917337840612"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Motion.div>

        {/* Ascending SVG Curve with Soft Drop Shadow (Desktop Stage) */}
        <svg
          className="ms-curve-svg"
          viewBox="0 0 1200 560"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="msCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="55%" stopColor="#0061ec" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
            <filter id="msCurveShadow" x="-10%" y="-20%" width="120%" height="160%">
              <feDropShadow dx="0" dy="12" stdDeviation="7" floodColor="#0061ec" floodOpacity="0.22" />
            </filter>
          </defs>
          <Motion.path
            d={CURVE_PATH}
            stroke="url(#msCurveGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            filter="url(#msCurveShadow)"
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.15, ease: EASE }}
          />
        </svg>

        {/* Milestone Nodes & Content */}
        <ol className="ms-curve-steps" ref={stepsRef}>
          {/* Mobile Scroll-Linked Vertical Track (background grey + animated blue fill) */}
          <div
            className="ms-curve-rail-bg"
            style={{ top: `${railStyle.top}px`, height: `${railStyle.height}px` }}
            aria-hidden="true"
          >
            <Motion.span className="ms-curve-rail-fill" style={{ scaleY: smoothProgress }} />
          </div>

          {STEPS.map((s, i) => {
            const isHovered = hoveredIndex === i;
            const isReached = i < reachedCount;
            return (
              <Motion.li
                key={s.num}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={`ms-curve-step ${isHovered ? 'is-hovered' : ''} ${isReached ? 'is-reached' : ''}`}
                style={{ '--node-left': s.left, '--node-top': s.top }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: EASE }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Floating White Rounded-Square Dot Node */}
                <span className="ms-curve-node" aria-hidden="true">
                  <span className="ms-curve-dot" />
                </span>

                {/* Step Content + Giant Subtle Watermark Number */}
                <div className="ms-curve-card">
                  <span className="ms-curve-watermark" aria-hidden="true">
                    {s.num}
                  </span>
                  <span className="ms-curve-when">{s.when}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default GoLiveTimeline;
