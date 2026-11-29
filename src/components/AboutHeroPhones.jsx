import React, { useState, useEffect } from 'react';
import appScreenLogin from '../assets/images/phones/app-screen-login.png';
import appScreenTeacher from '../assets/images/phones/app-screen-teacher.png';
import appScreenAnnouncements from '../assets/images/phones/app-screen-announcements.png';
import './AboutHeroPhones.css';

/**
 * AboutHeroPhones - 100% Exact 1:1 Pixel-Perfect Fit in 3D Switchable Device Frames
 *
 * All screenshots cropped to exact native active viewport (378 x 819)
 * with zero letterboxing, zero distortion, zero clipping.
 *
 * Phone 0: Login Portal (app-screen-login.png)
 * Phone 1: Teacher Operations Dashboard (app-screen-teacher.png)
 * Phone 2: Announcements & School Hub (app-screen-announcements.png)
 */
const phoneScreens = [
  {
    id: 0,
    title: 'Login Portal',
    image: appScreenLogin,
    alt: 'EduCrop Login Portal Screen'
  },
  {
    id: 1,
    title: 'Teacher Operations',
    image: appScreenTeacher,
    alt: 'EduCrop Teacher Operations Dashboard'
  },
  {
    id: 2,
    title: 'Announcements Hub',
    image: appScreenAnnouncements,
    alt: 'EduCrop Announcements & School Hub'
  }
];

const AboutHeroPhones = () => {
  // Teacher dashboard (Phone 1) is center by default
  const [activePhone, setActivePhone] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth automatic screen carousel - auto-changes every 1.8s
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActivePhone((prev) => (prev + 1) % phoneScreens.length);
    }, 1800);

    return () => clearInterval(timer);
  }, [isPaused, activePhone]);

  // Determine 3D carousel position for each phone index
  const getPhonePositionClass = (phoneIndex) => {
    const diff = (phoneIndex - activePhone + phoneScreens.length) % phoneScreens.length;
    if (diff === 0) return 'pos-center';
    if (diff === 1) return 'pos-right';
    return 'pos-left';
  };

  return (
    <div
      className="about-phone-stage"
      aria-label="EduCrop Mobile Platform Interactive Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ── 3D Phone Devices Viewport ── */}
      <div className="about-phone-viewport">
        {phoneScreens.map((screen, idx) => {
          const posClass = getPhonePositionClass(idx);
          const isCenter = posClass === 'pos-center';

          return (
            <div
              key={screen.id}
              className={`iphone-device ${posClass}`}
              onClick={() => setActivePhone(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActivePhone(idx);
                }
              }}
              title={`Click to focus ${screen.title}`}
              aria-label={`${screen.title} mobile frame ${isCenter ? '(Active)' : ''}`}
            >
              <div className="iphone-outer-rim">
                <div className="iphone-screen">
                  <img
                    src={screen.image}
                    alt={screen.alt}
                    className="iphone-screenshot-img"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default AboutHeroPhones;
