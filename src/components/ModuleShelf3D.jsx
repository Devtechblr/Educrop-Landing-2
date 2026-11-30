import React, { useEffect, useRef, useCallback } from 'react';
import './ModuleShelf3D.css';

// ── Authentic Higgsfield GPT Image 2.5 Vintage Worn Textures ──
const SHEET = {
  covers: ['https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010644_837e04ca-2418-45c1-b8e0-0233265c4cd5.png&w=1744&q=85', 1744, 2336],
  spines: ['https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010738_a3e47ead-18f2-4974-9468-06d16a25edc5.png&w=2688&q=85', 2688, 1152],
  fix: ['https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010831_3ebb874b-93dc-433e-87ed-6299aba720f0.png&w=1520&q=85', 1520, 2688],
  fix2: ['https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_092020_f96bc094-db7b-46de-9298-074a24e0a3b8.png&w=1520&q=85', 1520, 2688]
};

// ── Exact Crop Boxes in sheet pixels (x, y, w, h) ──
const CROP = {
  'spine-slot-0': ['spines', 266, 31, 189, 1089],
  'cover-slot-0': ['covers', 497, 72, 344, 659],

  'spine-slot-1': ['spines', 492, 31, 189, 1089],
  'cover-slot-1': ['covers', 914, 72, 342, 659],

  'spine-slot-2': ['fix', 197, 54, 324, 2566],
  'cover-slot-2': ['covers', 1332, 72, 344, 659],

  'spine-slot-3': ['spines', 937, 31, 188, 1089],
  'cover-slot-3': ['covers', 74, 813, 344, 676],

  'spine-slot-4': ['spines', 1157, 31, 185, 1090],
  'cover-slot-4': ['covers', 497, 815, 344, 674],

  'spine-slot-5': ['spines', 44, 32, 184, 1088],
  'cover-slot-5': ['covers', 74, 72, 347, 659],

  'spine-slot-6': ['fix2', 371, 15, 349, 2655],
  'cover-slot-6': ['covers', 915, 815, 342, 675],

  'spine-slot-7': ['spines', 1573, 31, 183, 1089],
  'cover-slot-7': ['covers', 1331, 815, 345, 675],

  'spine-slot-8': ['fix2', 808, 15, 347, 2656],
  'cover-slot-8': ['covers', 74, 1571, 345, 681],

  'spine-slot-9': ['spines', 2012, 31, 188, 1089],
  'cover-slot-9': ['covers', 496, 1577, 343, 678],

  'spine-slot-10': ['spines', 2236, 31, 189, 1089],
  'cover-slot-10': ['covers', 913, 1579, 343, 676],

  'spine-slot-11': ['spines', 2462, 31, 188, 1089],
  'cover-slot-11': ['covers', 1331, 1579, 344, 677]
};

// Preload sheets
if (typeof window !== 'undefined') {
  Object.values(SHEET).forEach(([url]) => {
    const img = new Image();
    img.src = url;
  });
}

// ── EduCrop Module Content: Exact Module Names & Vintage Palette ──
const BOOKS = [
  // AMS: Academic Management System (Slots 0 – 3)
  {
    slot: 0,
    code: 'AMS',
    system: 'AMS',
    title: 'Attendance Tracking',
    coverTitle: 'ATTENDANCE\nTRACKING',
    subtitle: 'AMS · BIOMETRIC LOGGING',
    edition: 'VOL. 01 / 2026',
    synopsis: 'Sub-second RFID and facial attendance with instant automated parent WhatsApp alerts.',
    image: '/assets/images/modules/vol01-attendance.jpg',
    coverBg: '#F3EFE6',
    spineBg: '#0D1E36',
    spineTextColor: '#EDE7D8'
  },
  {
    slot: 1,
    code: 'AMS',
    system: 'AMS',
    title: 'Leave Tracking',
    coverTitle: 'LEAVE\nTRACKING',
    subtitle: 'AMS · LEAVE APPROVALS',
    edition: 'VOL. 02 / 2026',
    synopsis: 'One-click digital faculty and student leave workflows with automated substitute rosters.',
    image: '/assets/images/modules/vol02-leave.jpg',
    coverBg: '#F2EDE4',
    spineBg: '#1C2E46',
    spineTextColor: '#EDE7D8'
  },
  {
    slot: 2,
    code: 'AMS',
    system: 'AMS',
    title: 'Results Analytics',
    coverTitle: 'RESULTS\nANALYTICS',
    subtitle: 'AMS · GPA & MARKSHEETS',
    edition: 'VOL. 03 / 2026',
    synopsis: 'Automated examination marksheets, GPA computations, and board-compliant rank analytics.',
    image: '/assets/images/modules/vol03-results.jpg',
    coverBg: '#EFEAE0',
    spineBg: '#DDD7CA',
    spineTextColor: '#141414'
  },
  {
    slot: 3,
    code: 'AMS',
    system: 'AMS',
    title: 'Curriculum & Examination',
    coverTitle: 'CURRICULUM\n& EXAMS',
    subtitle: 'AMS · SYLLABUS MAPPING',
    edition: 'VOL. 04 / 2026',
    synopsis: 'CBSE and ICSE syllabus timeline planner with intelligent automated examination scheduler.',
    image: '/assets/images/modules/vol04-exams.jpg',
    coverBg: '#F3EEE5',
    spineBg: '#1B1B1D',
    spineTextColor: '#EDE7D8'
  },

  // RMS: Receipt Management System (Slots 4 – 6)
  {
    slot: 4,
    code: 'RMS',
    system: 'RMS',
    title: 'Fee Management',
    coverTitle: 'FEE\nMANAGEMENT',
    subtitle: 'RMS · MULTI-GATEWAY PORTAL',
    edition: 'VOL. 05 / 2026',
    synopsis: 'UPI, netbanking, and card collections with automated dues reconciliation and reminders.',
    image: '/assets/images/modules/vol05-fee.jpg',
    coverBg: '#F4EFE6',
    spineBg: '#0F2C1F',
    spineTextColor: '#EDE7D8'
  },
  {
    slot: 5,
    code: 'RMS',
    system: 'RMS',
    title: 'Payroll Management',
    coverTitle: 'PAYROLL\nMANAGEMENT',
    subtitle: 'RMS · FISCAL DISBURSEMENTS',
    edition: 'VOL. 06 / 2026',
    synopsis: 'Automated faculty salary disbursement, Provident Fund deductions, and fiscal audit compliance.',
    image: '/assets/images/modules/vol06-payroll.jpg',
    coverBg: '#EFE9DE',
    spineBg: '#DCD4C4',
    spineTextColor: '#1A3366'
  },
  {
    slot: 6,
    code: 'RMS',
    system: 'RMS',
    title: 'Financial Reporting',
    coverTitle: 'FINANCIAL\nREPORTING',
    subtitle: 'RMS · DIGITAL LEDGERS',
    edition: 'VOL. 07 / 2026',
    synopsis: 'Instant tamper-proof digital fee receipts, balance sheets, and tax compliance statements.',
    image: '/assets/images/modules/vol07-financial.jpg',
    coverBg: '#F2EDE3',
    spineBg: '#132845',
    spineTextColor: '#EDE7D8'
  },

  // VMS: Visitor Management System (Slots 7 – 9)
  {
    slot: 7,
    code: 'VMS',
    system: 'VMS',
    title: 'Instant ID Scanning',
    coverTitle: 'INSTANT ID\nSCANNING',
    subtitle: 'VMS · OCR VERIFICATION',
    edition: 'VOL. 08 / 2026',
    synopsis: 'OCR scanning of government IDs in under 5 seconds with automatic host notification.',
    image: '/assets/images/modules/vol08-idscan.jpg',
    coverBg: '#F3EFE6',
    spineBg: '#DDD4C3',
    spineTextColor: '#141414'
  },
  {
    slot: 8,
    code: 'VMS',
    system: 'VMS',
    title: 'Digital Watchlist',
    coverTitle: 'DIGITAL\nWATCHLIST',
    subtitle: 'VMS · PERIMETER SECURITY',
    edition: 'VOL. 09 / 2026',
    synopsis: 'Real-time blacklist and security screening protecting school gates and campus perimeter 24/7.',
    image: '/assets/images/modules/vol09-watchlist.jpg',
    coverBg: '#EFEAE1',
    spineBg: '#1B1C1E',
    spineTextColor: '#EDE7D8'
  },
  {
    slot: 9,
    code: 'VMS',
    system: 'VMS',
    title: 'QR Code Access',
    coverTitle: 'QR CODE\nACCESS',
    subtitle: 'VMS · GATE PASS ACCESS',
    edition: 'VOL. 10 / 2026',
    synopsis: 'Encrypted single-use QR guest badges for parents, vendors, and visiting dignitaries.',
    image: '/assets/images/modules/vol10-qrcode.jpg',
    coverBg: '#F4EEE5',
    spineBg: '#112238',
    spineTextColor: '#EDE7D8'
  },

  // TMS: Transport Management System (Slots 10 – 11)
  {
    slot: 10,
    code: 'TMS',
    system: 'TMS',
    title: 'Real-Time Tracking',
    coverTitle: 'REAL-TIME\nTRACKING',
    subtitle: 'TMS · LIVE GPS TELEMATICS',
    edition: 'VOL. 11 / 2026',
    synopsis: 'Sub-second campus bus live GPS telemetry with live map view and accurate parent ETA.',
    image: '/assets/images/modules/vol11-tracking.jpg',
    coverBg: '#F3EFE6',
    spineBg: '#DDD7C8',
    spineTextColor: '#141414'
  },
  {
    slot: 11,
    code: 'TMS',
    system: 'TMS',
    title: 'Route Optimization',
    coverTitle: 'ROUTE\nOPTIMIZATION',
    subtitle: 'TMS · MULTI-STOP FLEET',
    edition: 'VOL. 12 / 2026',
    synopsis: 'Dynamic multi-stop route optimization reducing campus fuel expenses and student transit time.',
    image: '/assets/images/modules/vol12-route.jpg',
    coverBg: '#EFE9DE',
    spineBg: '#152438',
    spineTextColor: '#EDE7D8'
  }
];

const NUM_BOOKS = 12;
const TOTAL_TAPES = 36; // 3 continuous copies for infinite endless shelf loop

const ModuleShelf3D = () => {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const tapeRefs = useRef([]);
  const captionTitleMaskRef = useRef(null);
  const captionSubMaskRef = useRef(null);
  const captionYearMaskRef = useRef(null);
  const cursorRef = useRef(null);

  const stateRef = useRef({
    s: 17,          // Continuous virtual scroll in tape units
    T: 17,          // Target scroll
    isDragging: false,
    dragStartX: 0,
    dragStartT: 17,
    hasDragged: false,
    hoveredIndex: -1,
    lift: new Float32Array(TOTAL_TAPES),
    mx: -9999,
    my: -9999,
    cx: -9999,
    cy: -9999,
    tiltX: 0,
    tiltY: 0,
    H: 380,
    ws: 64,
    d: 200,
    gap: 11,
    wheelTimeout: null,
    lastFrameTime: 0,
    currentBook: 5,
  });

  // Caption swap animation (Web Animations API)
  const updateCaption = useCallback((bookIdx, dir = 1) => {
    const book = BOOKS[bookIdx];
    if (!book) return;

    const masks = [
      { ref: captionTitleMaskRef, text: book.title, className: 'lv-cap-title-text' },
      { ref: captionSubMaskRef, text: book.subtitle, className: 'lv-cap-sub-text' },
      { ref: captionYearMaskRef, text: book.edition, className: 'lv-cap-year-text' }
    ];

    masks.forEach(({ ref, text, className }) => {
      const container = ref.current;
      if (!container) return;

      const oldSpan = container.querySelector('.lv-active-line');
      const newSpan = document.createElement('span');
      newSpan.className = `lv-cap-line lv-active-line ${className}`;
      newSpan.textContent = text;
      container.appendChild(newSpan);

      newSpan.animate(
        [
          { transform: `translateY(${dir * 105}%)` },
          { transform: 'translateY(0%)' }
        ],
        {
          duration: 650,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both'
        }
      );

      if (oldSpan && oldSpan !== newSpan) {
        oldSpan.classList.remove('lv-active-line');
        const leaving = oldSpan.animate(
          [
            { transform: 'translateY(0%)' },
            { transform: `translateY(${-dir * 105}%)` }
          ],
          {
            duration: 650,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'both'
          }
        );
        leaving.onfinish = () => {
          if (oldSpan.parentNode === container) {
            container.removeChild(oldSpan);
          }
        };
      }
    });
  }, []);

  // Jump to specific book index smoothly (shortest route around continuous loop)
  const goToBook = useCallback((targetBookIdx) => {
    const st = stateRef.current;
    const curMod = ((Math.round(st.T) % NUM_BOOKS) + NUM_BOOKS) % NUM_BOOKS;
    let diff = targetBookIdx - curMod;
    if (diff > NUM_BOOKS / 2) diff -= NUM_BOOKS;
    if (diff < -NUM_BOOKS / 2) diff += NUM_BOOKS;
    st.T = Math.round(st.T) + diff;
  }, []);

  const stepTarget = useCallback((step) => {
    const st = stateRef.current;
    st.T = Math.round(st.T) + step;
  }, []);

  // Listen for jump events from the AccordionGallery above
  useEffect(() => {
    const handleJump = (e) => {
      const { bookIndex } = e.detail || {};
      if (typeof bookIndex === 'number') {
        goToBook(bookIndex);
      }
    };
    window.addEventListener('jump-to-shelf-book', handleJump);
    return () => window.removeEventListener('jump-to-shelf-book', handleJump);
  }, [goToBook]);

  // Pointer & Drag Handlers
  const handlePointerDown = (e) => {
    const st = stateRef.current;
    st.isDragging = true;
    st.dragStartX = e.clientX;
    st.dragStartT = st.T;
    st.hasDragged = false;
  };

  const handlePointerMove = (e) => {
    const st = stateRef.current;
    st.mx = e.clientX;
    st.my = e.clientY;

    if (st.isDragging) {
      const dx = e.clientX - st.dragStartX;
      if (Math.abs(dx) > 5) {
        st.hasDragged = true;
      }
      const tapePitch = st.ws + st.gap;
      st.T = st.dragStartT - dx / tapePitch;
    }
  };

  const handlePointerUp = () => {
    const st = stateRef.current;
    if (st.isDragging) {
      st.isDragging = false;
      st.T = Math.round(st.T);
    }
  };

  // Sideways wheel / trackpad swipe (or Shift + wheel) spins the shelf. Plain vertical
  // scrolling is left alone so the page keeps scrolling past this full-height section.
  // Registered natively with passive: false so preventDefault actually works.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const handleWheel = (e) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horizontal && !e.shiftKey) return;
      e.preventDefault();

      const st = stateRef.current;
      const delta = horizontal ? e.deltaX : e.deltaY;
      const tapePitch = st.ws + st.gap;
      st.T += (delta / tapePitch) * 0.5;

      if (st.wheelTimeout) clearTimeout(st.wheelTimeout);
      st.wheelTimeout = setTimeout(() => {
        st.T = Math.round(st.T);
      }, 160);
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepTarget(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepTarget(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepTarget]);

  // Main 60fps RequestAnimationFrame Continuous Infinite Loop Engine
  useEffect(() => {
    const st = stateRef.current;
    let animId;

    const measureProbe = () => {
      const isMobile = window.innerWidth <= 767;
      const H = isMobile
        ? Math.min(window.innerWidth * 0.60, window.innerHeight * 0.40)
        : Math.min(window.innerHeight * 0.46, window.innerWidth * 0.31);

      st.H = Math.max(260, Math.round(H));
      st.ws = Math.round((st.H * 142) / 840);
      st.d = Math.round((st.H * 474) / 900);
      st.gap = Math.round(st.H * 0.03);

      if (stageRef.current) {
        stageRef.current.style.setProperty('--ws', `${st.ws}px`);
        stageRef.current.style.setProperty('--d', `${st.d}px`);
        stageRef.current.style.setProperty('--H', `${st.H}px`);
      }
    };

    measureProbe();
    window.addEventListener('resize', measureProbe);

    st.lastFrameTime = performance.now();
    const initCaptionTimer = setTimeout(() => {
      updateCaption(5, 1);
    }, 0);

    const tick = (now) => {
      const dt = Math.min((now - st.lastFrameTime) / 1000, 0.05);
      st.lastFrameTime = now;

      // 1. Spring physics
      const k = st.isDragging ? 18 : 5.2;
      st.s += (st.T - st.s) * (1 - Math.exp(-k * dt));
      if (Math.abs(st.T - st.s) < 1e-4) st.s = st.T;

      // Continuous infinite seamless wrapping loop
      if (st.s < 6) {
        st.s += NUM_BOOKS;
        st.T += NUM_BOOKS;
      } else if (st.s > 30) {
        st.s -= NUM_BOOKS;
        st.T -= NUM_BOOKS;
      }

      const activeMod = ((Math.round(st.s) % NUM_BOOKS) + NUM_BOOKS) % NUM_BOOKS;
      if (activeMod !== st.currentBook) {
        const dir = Math.sign(st.T - st.s) || 1;
        st.currentBook = activeMod;
        updateCaption(activeMod, dir);
      }

      // 2. Cursor tracking (strictly within container)
      const cursorEl = cursorRef.current;
      const isFine = window.matchMedia('(pointer: fine)').matches;
      const containerEl = containerRef.current;
      const rect = containerEl ? containerEl.getBoundingClientRect() : null;
      const isInside = rect && st.mx >= rect.left && st.mx <= rect.right && st.my >= rect.top && st.my <= rect.bottom;

      if (cursorEl && isFine) {
        cursorEl.style.opacity = isInside ? '1' : '0';
        if (st.cx === -9999) {
          st.cx = st.mx;
          st.cy = st.my;
        } else {
          st.cx += (st.mx - st.cx) * (1 - Math.exp(-16 * dt));
          st.cy += (st.my - st.cy) * (1 - Math.exp(-16 * dt));
        }
        cursorEl.style.transform = `translate3d(${st.cx}px, ${st.cy}px, 0)`;
      }

      // 3. Mouse Tilt towards cursor on active cover
      const W = window.innerWidth;
      const cy = window.innerHeight * 0.5;
      const onCover =
        isInside &&
        Math.abs(st.mx - W / 2) < 0.55 * st.d &&
        Math.abs(st.my - cy) < 0.55 * st.H &&
        Math.abs(st.T - st.s) < 0.3;

      // No pointer seen yet (touch devices, or before the first mouse move): mx is
      // still the -9999 sentinel, which would tilt the open book ~135° and hide its cover.
      const hasPointer = st.mx !== -9999;
      const targetTiltY = !hasPointer
        ? 0
        : onCover
          ? ((st.mx - W / 2) / (0.55 * st.d)) * 9
          : ((st.mx - W / 2) / W) * 5;
      const targetTiltX = onCover
        ? -((st.my - cy) / (st.H / 2)) * 6
        : 0;

      st.tiltY += (targetTiltY - st.tiltY) * (1 - Math.exp(-7 * dt));
      st.tiltX += (targetTiltX - st.tiltX) * (1 - Math.exp(-7 * dt));

      if (cursorEl && isFine) {
        cursorEl.classList.toggle('lv-cur-spine', st.hoveredIndex >= 0 && !onCover);
      }



      // 5. Update 3D transforms for all 36 tapes (infinite loop)
      const halfW = W / 2;
      const cullBound = halfW + 1.5 * st.d;

      for (let v = 0; v < TOTAL_TAPES; v++) {
        const tapeEl = tapeRefs.current[v];
        if (!tapeEl) continue;

        // Continuous relative index r in range [-18, 18]
        const r = ((((v - st.s) % TOTAL_TAPES) + TOTAL_TAPES * 1.5) % TOTAL_TAPES) - TOTAL_TAPES / 2;

        // Smooth step B(r)
        const b = Math.abs(r) < 1
          ? (r + Math.sin(Math.PI * r) / Math.PI) / 2
          : Math.sign(r) * 0.5;

        // Horizontal position x = F(r)
        const x = r * (st.ws + st.gap) + (st.d - st.ws + 1.6 * st.gap) * b;

        // Off-screen culling
        if (Math.abs(x) > cullBound) {
          tapeEl.style.visibility = 'hidden';
          continue;
        }
        tapeEl.style.visibility = 'visible';

        // Openness o = smoothstep(max(0, 1 - |r|))
        const dist = Math.max(0, 1 - Math.abs(r));
        const o = dist * dist * (3 - 2 * dist);

        // Hover lift
        const isHovered = st.hoveredIndex === v && Math.abs(r) > 0.5;
        const targetLift = isHovered ? 1 : 0;
        st.lift[v] += (targetLift - st.lift[v]) * (1 - Math.exp(-12 * dt));
        const liftVal = st.lift[v];

        // 3D Rotations & Translations
        const rotY = -90 * o + st.tiltY * o;
        const rotX = st.tiltX * o;
        const rotZ = -4.5 * o;
        const transZ = o * 0.2 * st.H;
        const transY = -o * 0.025 * st.H - liftVal * 0.045 * st.H;

        tapeEl.style.transform = `translate3d(${x.toFixed(2)}px, ${transY.toFixed(2)}px, ${transZ.toFixed(2)}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        tapeEl.style.zIndex = Math.round(100 - Math.abs(r) * 4);

        // Shading
        const spineShade = (o * 0.55).toFixed(3);
        const coverShade = ((1 - o) * 0.5).toFixed(3);
        tapeEl.style.setProperty('--spine-shade', spineShade);
        tapeEl.style.setProperty('--cover-shade', coverShade);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      clearTimeout(initCaptionTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', measureProbe);
    };
  }, [updateCaption]);

  return (
    <section
      id="module-shelf-3d"
      ref={containerRef}
      className="lv-root"
      aria-label="EduCrop 3D Enterprise Shelf"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      {/* ── Vintage Full-Screen Paper Grain Texture Layer ── */}
      <div className="lv-grain" aria-hidden="true">
        <svg width="220" height="220" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
          <filter id="lvGrainFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0.22 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#lvGrainFilter)" />
        </svg>
      </div>

      {/* ── Custom Ring Cursor / Cobalt OPEN Disc ── */}
      <div ref={cursorRef} className="lv-cursor" aria-hidden="true">
        <div className="lv-cur-ring" />
        <div className="lv-cur-dot" />

      </div>

      <h2 className="lv-shelf-title">The <span className="lv-shelf-title-brand">Educrop</span> bookshelf</h2>

      {/* ── The 3D Shelf Stage (Continuous Infinite Repeating Loop) ── */}
      <div className="lv-shelf-section" aria-label="3D continuous bookshelf">
        <div ref={stageRef} className="lv-stage">
          {Array.from({ length: TOTAL_TAPES }).map((_, v) => {
            const bookIdx = v % NUM_BOOKS;
            const book = BOOKS[bookIdx];

            return (
              <div
                key={v}
                ref={(el) => (tapeRefs.current[v] = el)}
                className="lv-tape"
                onPointerEnter={() => {
                  stateRef.current.hoveredIndex = v;
                }}
                onPointerLeave={() => {
                  if (stateRef.current.hoveredIndex === v) {
                    stateRef.current.hoveredIndex = -1;
                  }
                }}
                aria-label={`${book.title} (${book.code})`}
              >
                {/* Authentic Vintage Spine Face (.lv-face-sp) */}
                <div
                  className="lv-face lv-face-sp"
                  style={{
                    '--sp-bg': book.spineBg,
                    '--sp-color': book.spineTextColor
                  }}
                >
                  <div className="lv-shade" style={{ opacity: 'var(--spine-shade, 0)' }} />
                  <div className="lv-sp-card">
                    {/* Top Inset: Miniature Photo Preview of the real topic */}
                    <div className="lv-sp-thumb-wrap">
                      <img
                        src={book.image}
                        alt=""
                        className="lv-sp-thumb"
                        aria-hidden="true"
                        loading="lazy"
                      />
                      <div className="lv-sp-vol-badge">{book.edition.split(' / ')[0]}</div>
                    </div>

                    {/* Middle Spine Title */}
                    <div className="lv-sp-title-wrap">
                      <span className="lv-sp-printed-title">{book.title.toUpperCase()}</span>
                    </div>

                    {/* Bottom Spine Mark */}
                    <div className="lv-sp-bottom-mark">
                      <span className="lv-sp-code-badge">{book.code}</span>
                      <span className="lv-sp-brand">
                        <span className="lv-brand-edu">Edu</span>
                        <span className="lv-brand-crop">Crop</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Authentic Vintage Front Cover Face (.lv-face-cv) */}
                <div
                  className="lv-face lv-face-cv"
                  style={{ '--cv-bg': book.coverBg }}
                >
                  <div className="lv-shade" style={{ opacity: 'var(--cover-shade, 0)' }} />
                  <div className="lv-cv-card">
                    {/* Top Header */}
                    <div className="lv-cv-header">
                      <div className="lv-cv-meta-row">
                        <span className="lv-cv-code">{book.code} ARCHITECTURE</span>
                        <span className="lv-cv-vol">{book.edition.split(' / ')[0]}</span>
                      </div>
                      <h2 className="lv-cv-title">
                        {book.coverTitle.split('\n').map((line, li) => (
                          <span key={li} className="lv-cv-title-line">{line}</span>
                        ))}
                      </h2>
                      <div className="lv-cv-sub">{book.subtitle}</div>
                    </div>

                    {/* Realistic Editorial Photo Frame */}
                    <div className="lv-cv-photo-frame">
                      <img
                        src={book.image}
                        alt={book.title}
                        className="lv-cv-photo"
                        loading="lazy"
                      />
                      <div className="lv-cv-photo-border" />
                    </div>

                    {/* Bottom Archival Seal & Metadata */}
                    <div className="lv-cv-footer">
                      <span className="lv-cv-footnote">
                        EDITION 2026 · <span className="lv-brand-inline"><span className="lv-brand-edu">Edu</span><span className="lv-brand-crop">Crop</span></span>
                      </span>
                      <div className="lv-cv-serial">EC-{book.code}-{String(book.slot + 1).padStart(2, '0')}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>



      {/* ── 6. Navigation Left & Right Arrows ── */}
      <button
        type="button"
        className="lv-nav-arrow lv-nav-prev"
        onClick={() => stepTarget(-1)}
        aria-label="Previous volume"
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M5 1 L1 5 L5 9 M1 5 L17 5" />
        </svg>
      </button>

      <button
        type="button"
        className="lv-nav-arrow lv-nav-next"
        onClick={() => stepTarget(1)}
        aria-label="Next volume"
      >
        <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M13 1 L17 5 L13 9 M17 5 L1 5" />
        </svg>
      </button>

    </section>
  );
};

export default ModuleShelf3D;
