import React, { useRef, useState, useCallback, useEffect } from 'react';

/**
 * TiltCard - 3D interactive tilt effect with dynamic specular glare & parallax depth
 */
const TiltCard = ({
  children,
  className = '',
  onClick,
  maxTilt = 14,
  scale = 1.03,
  glare = true
}) => {
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const resetTimerRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const applyTiltAt = useCallback((clientX, clientY) => {
    if (!cardRef.current) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Normalized coordinates clamped to [-1, 1]
      const normX = Math.max(-1, Math.min(1, (x - rect.width / 2) / (rect.width / 2)));
      const normY = Math.max(-1, Math.min(1, (y - rect.height / 2) / (rect.height / 2)));

      const rotateX = -normY * maxTilt;
      const rotateY = normX * maxTilt;

      setStyle({
        transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 0.12s cubic-bezier(0.03, 0.98, 0.52, 0.99), box-shadow 0.25s ease',
        transitionDelay: '0s',
        transformStyle: 'preserve-3d',
      });

      if (glare) {
        const glareX = Math.max(0, Math.min(100, (x / rect.width) * 100));
        const glareY = Math.max(0, Math.min(100, (y / rect.height) * 100));
        setGlareStyle({
          opacity: 0.55,
          background: `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.12) 45%, rgba(255, 255, 255, 0) 70%)`,
          transition: 'opacity 0.2s ease',
        });
      }
    });
  }, [maxTilt, scale, glare]);

  const resetTilt = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setStyle({
      transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
      transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease',
      transitionDelay: '0s',
      transformStyle: 'preserve-3d',
    });

    if (glare) {
      setGlareStyle({
        opacity: 0,
        transition: 'opacity 0.4s ease',
      });
    }

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      setStyle({});
      resetTimerRef.current = null;
    }, 560);
  }, [glare]);

  const handlePointerMove = useCallback((e) => {
    if (e.pointerType === 'touch') return;
    applyTiltAt(e.clientX, e.clientY);
  }, [applyTiltAt]);

  const handlePointerDown = useCallback((e) => {
    if (e.pointerType === 'touch') {
      applyTiltAt(e.clientX, e.clientY);
    }
  }, [applyTiltAt]);

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={resetTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
      style={style}
    >
      {glare && (
        <div
          className="tilt-card-glare"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 10,
            ...glareStyle,
          }}
        />
      )}
      {children}
    </div>
  );
};

export default TiltCard;
