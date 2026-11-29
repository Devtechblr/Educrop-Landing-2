import React, { useRef, useState, useCallback, useEffect } from 'react';

/**
 * TiltCard - 3D interactive tilt effect with dynamic specular glare & parallax depth
 */
const TiltCard = ({
  children,
  className = '',
  onClick,
  maxTilt = 12,
  scale = 1.03,
  glare = true
}) => {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Calculate rotation between -maxTilt and +maxTilt degrees
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale3d(${scale}, ${scale}, ${scale})`,
      transition: 'transform 0.1s ease-out, box-shadow 0.2s ease',
      transformStyle: 'preserve-3d',
    });

    if (glare) {
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      setGlareStyle({
        opacity: 0.55,
        background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.1) 45%, rgba(255, 255, 255, 0) 70%)`,
        transition: 'opacity 0.2s ease',
      });
    }
  }, [isTouch, maxTilt, scale, glare]);

  const handleMouseLeave = useCallback(() => {
    if (isTouch) return;
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
      transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s ease',
      transformStyle: 'preserve-3d',
    });
    if (glare) {
      setGlareStyle({
        opacity: 0,
        transition: 'opacity 0.45s ease',
      });
    }
  }, [isTouch, glare]);

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
    >
      {glare && (
        <div
          className="tilt-card-glare"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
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
