import React, { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import feedingIndiaJourney from '../assets/images/feedingindia-journey.webp';
import feedingIndiaAurora from '../assets/images/feedingindia-aurora.svg';
import educropAppQr from '../assets/images/educrop-app-qr.png';
import educropLogoMark from '../assets/images/educrop-logo-mark.png';
import iconApple from '../assets/images/icon-apple.png';
import './FeedingIndiaCta.css';

/**
 * FeedingIndiaCta - Exact Matching Impact CTA Section for EduCrop Platform
 *
 * Features:
 * - Floating inset-border card with rounded-40px profile
 * - Layered SVG Aurora gradient mesh background
 * - 2-column layout (Left: Headline & Pill Buttons, Right: 3D phone device mockup with children)
 * - Interactive QR code modal for Google Play and App Store
 */
const FeedingIndiaCta = () => {
  const [activeModal, setActiveModal] = useState(null); // 'google-play' | 'app-store' | null

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    if (activeModal) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal]);

  return (
    <section className="fi-cta-section" id="your-impact">
      {/* ── Main Container Card ── */}
      <div className="fi-cta-card">
        {/* Aurora Gradient Background */}
        <img
          src={feedingIndiaAurora}
          alt="Aurora Background"
          className="fi-aurora-bg"
          loading="lazy"
        />

        {/* Responsive Grid Content */}
        <div className="fi-cta-grid">
          {/* Left Column: Heading, Subtitle & Buttons */}
          <div className="fi-cta-left">
            <h2 className="fi-cta-heading">
              <span className="fi-text-main">Here's to you, who dares to modernize a </span>
              <span className="fi-text-highlight">campus!</span>
            </h2>

            <p className="fi-cta-subtitle">
              Experience seamless campus management on
            </p>

            <div className="fi-buttons-wrap">
              {/* Google Play Pill Button */}
              <button
                type="button"
                className="store-badge-btn"
                onClick={() => setActiveModal('google-play')}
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
              </button>

              {/* Web App Pill Button */}
              <button
                type="button"
                className="store-badge-btn"
                onClick={() => setActiveModal('app-store')}
                aria-label="Download on the Web App"
              >
                <div className="store-badge-icon">
                  <img src={iconApple} alt="Apple App Store" className="store-apple-logo-img" />
                </div>
                <div className="store-badge-labels">
                  <span className="store-badge-sub">Download on the</span>
                  <span className="store-badge-main">Web App</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: 3D Phone with Children Mockup */}
          <div className="fi-cta-right">
            <div className="fi-journey-img-wrap">
              <img
                src={feedingIndiaJourney}
                alt="EduCrop Campus Journey"
                className="fi-journey-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Interactive QR Code Modal ── */}
      {activeModal && (
        <div
          className="fi-modal-backdrop"
          onClick={() => setActiveModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fi-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              className="fi-modal-close-btn"
              onClick={() => setActiveModal(null)}
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {/* Brand Logo */}
            <div className="fi-modal-brand-header">
              <img
                src={educropLogoMark}
                alt="EduCrop"
                className="fi-modal-logo"
              />
              <span className="fi-modal-brand-title">EduCrop</span>
            </div>

            <h3 className="fi-modal-title">Scan the QR below</h3>
            <p className="fi-modal-desc">
              to access EduCrop on {activeModal === 'google-play' ? 'Android' : 'Web App'}
            </p>

            {/* QR Code */}
            <div className="fi-modal-qr-box">
              <img
                src={educropAppQr}
                alt="EduCrop App QR Code"
                className="fi-modal-qr-img"
              />
            </div>

            {/* Download / Direct Link Button */}
            <a
              href={
                activeModal === 'google-play'
                  ? 'https://play.google.com/store/apps/details?id=com.Educrop.printerwrapper'
                  : 'https://org.educrop.com'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="fi-modal-open-btn"
            >
              <span>{activeModal === 'google-play' ? 'Get on Google Play' : 'Launch Web App'}</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
};

export default FeedingIndiaCta;
