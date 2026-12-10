import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

import './AccordionGallery.css';

const DEFAULT_ITEMS = [
  { image: 'https://picsum.photos/id/1015/900/1200', label: 'Canyon', link: '#' },
  { image: 'https://picsum.photos/id/1018/900/1200', label: 'Ridgeline', link: '#' },
  { image: 'https://picsum.photos/id/1039/900/1200', label: 'Falls', link: '#' },
  { image: 'https://picsum.photos/id/1043/900/1200', label: 'Harbour', link: '#' },
  { image: 'https://picsum.photos/id/1044/900/1200', label: 'Skyline', link: '#' }
];

const AccordionGallery = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 2,
  accentColor = '#ffffff',
  overlayColor = '#060010',
  textColor = '#ffffff',
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = 'horizontal',
  duration = 0.6,
  ease = 'power3.out',
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = 'hover',
  clickToActivate = true,
  showLabels = true,
  grayscale = true,
  className = ''
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);

  const [isResponsiveVertical, setIsResponsiveVertical] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 960px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 960px)');
    const onChange = (e) => setIsResponsiveVertical(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const vertical = orientation === 'vertical' || isResponsiveVertical;
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1));
  const [galleryHeight, setGalleryHeight] = useState(height);
  const effectiveRatioRef = useRef(expandRatio);
  const mobileSizesRef = useRef({ activeHeight: 320, stripHeight: 68 });
  const touchRecentRef = useRef(false);
  const touchTimerRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  const applyLayout = useCallback(
    (animate, targetActive = activeRef.current) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(effectiveRatioRef.current, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;
      const { activeHeight, stripHeight } = mobileSizesRef.current;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? (isResponsiveVertical ? 0.52 : duration) : 0;
      const tweenEase = isResponsiveVertical ? 'power3.out' : ease;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === targetActive;
        const media = mediaRefs.current[i];
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        if (isResponsiveVertical) {
          tl.to(
            panel,
            {
              height: isActive ? activeHeight : stripHeight,
              flexBasis: 'auto',
              flexGrow: 0,
              flexShrink: 0,
              duration: dur,
              ease: tweenEase,
              overwrite: 'auto'
            },
            0
          );
        } else {
          const rot = isActive ? 0 : i < targetActive ? tilt : -tilt;
          const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };
          tl.to(
            panel,
            {
              flexGrow: isActive ? grow : 1,
              clearProps: 'height,flexBasis,flexShrink',
              ...rotProp,
              duration: dur,
              ease: tweenEase,
              overwrite: 'auto'
            },
            0
          );
        }

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, targetActive - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': gray,
              '--ag-dim': isActive ? 0 : 0.35,
              duration: dur,
              ease: tweenEase,
              overwrite: 'auto'
            },
            0
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            tl.to([bar, text], { opacity: 1, x: 0, duration: dur, ease: tweenEase, stagger: prefersReduced ? 0 : stagger }, 0);
          } else {
            tl.to([bar, text], { opacity: 0, x: -14, duration: dur * 0.6, ease: tweenEase }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      count,
      duration,
      ease,
      vertical,
      isResponsiveVertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
      prefersReduced
    ]
  );

  const applyLayoutRef = useRef(applyLayout);

  useEffect(() => {
    applyLayoutRef.current = applyLayout;
  }, [applyLayout]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (isResponsiveVertical && rect.width > 0) {
        const activeHeight = Math.round(rect.width);
        const stripHeight = Math.max(60, Math.round(rect.width * 0.21));
        const totalGaps = gap * (count - 1);
        const usableH = activeHeight + stripHeight * (count - 1);
        const totalH = usableH + totalGaps;
        const r = activeHeight / Math.max(usableH, 1);

        effectiveRatioRef.current = r;
        mobileSizesRef.current = { activeHeight, stripHeight };
        mediaSizeRef.current = activeHeight;
        el.style.setProperty('--ag-media-size', `${activeHeight}px`);
        el.style.setProperty('--ag-active-h', `${activeHeight}px`);
        el.style.setProperty('--ag-strip-h', `${stripHeight}px`);
        el.style.height = `${totalH}px`;
        setGalleryHeight(totalH);
      } else {
        const total = vertical ? rect.height : rect.width;
        const usable = Math.max(total - gap * (count - 1), 120);
        const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
        const activeWidth = usable * r;
        const size = Math.max(140, activeWidth);

        effectiveRatioRef.current = r;
        mediaSizeRef.current = size;
        el.style.setProperty('--ag-media-size', `${size}px`);

        if (!vertical) {
          const dynamicH = Math.round(activeWidth);
          if (dynamicH > 100) {
            el.style.height = `${dynamicH}px`;
            setGalleryHeight(dynamicH);
          }
        }
      }

      applyLayoutRef.current(false, activeRef.current);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [gap, count, expandRatio, vertical, isResponsiveVertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current, active);
    firstRunRef.current = false;
  }, [active, applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
      if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    },
    []
  );

  const handleEnter = i => {
    if (isResponsiveVertical || touchRecentRef.current) return;
    if (trigger === 'hover') setActive(i);
  };

  const handleTouchStart = () => {
    touchRecentRef.current = true;
    if (touchTimerRef.current) clearTimeout(touchTimerRef.current);
    touchTimerRef.current = setTimeout(() => {
      touchRecentRef.current = false;
    }, 700);
  };

  const handleClick = (i, e) => {
    if (clickToActivate === 'mobile') {
      if (isResponsiveVertical || window.matchMedia('(max-width: 960px), (hover: none)').matches) {
        e.preventDefault();
        setActive(i);
      }
      return;
    }
    if (!clickToActivate) {
      e.preventDefault();
      return;
    }
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ag-accent': accentColor,
        '--ag-overlay': overlayColor,
        '--ag-text': textColor,
        '--ag-gap': `${gap}px`,
        '--ag-radius': `${radius}px`,
        height: isResponsiveVertical
          ? `${galleryHeight}px`
          : vertical
            ? `${Math.round(height * 1.6)}px`
            : `${galleryHeight}px`
      }}
      role="list"
      aria-label="Image accordion gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const Tag = item.link ? 'a' : 'div';
        return (
          <Tag
            key={i}
            ref={el => (panelRefs.current[i] = el)}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            style={{ borderRadius: `${radius}px`, '--ag-mobile-order': isActive ? 0 : i + 1 }}
            href={item.link || undefined}
            onClick={e => handleClick(i, e)}
            onTouchStart={handleTouchStart}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => {
              if (!isResponsiveVertical) setActive(i);
            }}
            onKeyDown={e => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? 'true' : undefined}
            aria-label={item.label}
          >
            <span className="ag-panel__frame">
              <span className="ag-panel__media" ref={el => (mediaRefs.current[i] = el)}>
                <img src={item.image} alt={item.alt || item.label || ''} draggable="false" />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label" aria-hidden="true">
                <span className="ag-panel__bar" ref={el => (barRefs.current[i] = el)} />
                <span className="ag-panel__text" ref={el => (textRefs.current[i] = el)}>
                  <span className="ag-panel__title">{item.label}</span>
                  {item.description && <span className="ag-panel__description">{item.description}</span>}
                </span>
              </span>
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
