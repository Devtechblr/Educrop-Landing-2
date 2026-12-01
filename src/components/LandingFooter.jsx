import React from 'react';
import { useNavigate } from 'react-router-dom';
import iconYoutube from '../assets/images/icon-youtube.png';
import iconWhatsapp from '../assets/images/icon-whatsapp.png';
import iconGmail from '../assets/images/icon-gmail.png';
import iconPhone from '../assets/images/icon-phone.png';
import './LandingFooter.css';

const LandingFooter = () => {
  const navigate = useNavigate();

  const handleNav = (path, hash) => {
    navigate(path);
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <footer className="landing-footer" id="contact">
      {/* Top Main Section */}
      <div className="footer-main-container">
        
        {/* Column 1: Brand & Contact */}
        <div className="footer-col-brand">
          <div className="footer-logo" onClick={() => handleNav('/')} style={{ cursor: 'pointer' }}>
            <img src="/assets/images/educroplogo.png" alt="EduCrop Logo" className="footer-logo-img" />
          </div>
          <p className="footer-tagline">
            Smart campus infrastructure for modern educational institutions.
          </p>

          <div className="footer-contact-list">
            <a href="mailto:info@educrop.com" className="footer-contact-item">
              <img src={iconGmail} alt="Email" className="footer-contact-img" />
              <span>info@educrop.com</span>
            </a>
            <a href="tel:+917337840612" className="footer-contact-item">
              <img src={iconPhone} alt="Phone" className="footer-contact-img" />
              <span>+91 73378 40612</span>
            </a>
          </div>

          <div className="footer-socials">
            <a href="https://youtube.com/@educropblr?si=UbiaZohs1gdn3jsl" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="YouTube">
              <img src={iconYoutube} alt="YouTube" className="footer-social-img" />
            </a>
            <a href="https://wa.me/917337840612" target="_blank" rel="noopener noreferrer" className="social-pill" aria-label="WhatsApp">
              <img src={iconWhatsapp} alt="WhatsApp" className="footer-social-img" />
            </a>
            <a href="mailto:info@devcreationsblr.com" className="social-pill" aria-label="Mail">
              <img src={iconGmail} alt="Mail" className="footer-social-img" />
            </a>
          </div>
        </div>

        {/* Column 2: Platform Modules */}
        <div className="footer-col-nav">
          <h4 className="footer-col-title">Platform</h4>
          <ul className="footer-nav-list">
            <li>
              <a href="/product#vms" onClick={(e) => { e.preventDefault(); handleNav('/product', 'vms'); }}>
                <span className="badge-tag">VMS</span> Visitor Management
              </a>
            </li>
            <li>
              <a href="/product#rms" onClick={(e) => { e.preventDefault(); handleNav('/product', 'rms'); }}>
                <span className="badge-tag">RMS</span> Receipt Management
              </a>
            </li>
            <li>
              <a href="/product#ams" onClick={(e) => { e.preventDefault(); handleNav('/product', 'ams'); }}>
                <span className="badge-tag">AMS</span> Academic Management
              </a>
            </li>
            <li>
              <a href="/product#tms" onClick={(e) => { e.preventDefault(); handleNav('/product', 'tms'); }}>
                <span className="badge-tag">TMS</span> Transport Management
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Navigation */}
        <div className="footer-col-nav">
          <h4 className="footer-col-title">Navigation</h4>
          <ul className="footer-nav-list">
            <li>
              <a href="/" onClick={(e) => { e.preventDefault(); handleNav('/'); }}>Home</a>
            </li>
            <li>
              <a href="/about" onClick={(e) => { e.preventDefault(); handleNav('/about'); }}>About Us</a>
            </li>
            <li>
              <a href="/product" onClick={(e) => { e.preventDefault(); handleNav('/product'); }}>Products & Features</a>
            </li>
            <li>
              <a href="/tutorials" onClick={(e) => { e.preventDefault(); handleNav('/tutorials'); }}>Tutorials</a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => { e.preventDefault(); handleNav('/contact'); }}>Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Downloads */}
        <div className="footer-col-nav">
          <h4 className="footer-col-title">Legal & Trust</h4>
          <ul className="footer-nav-list">
            <li>
              <a href="/privacy" onClick={(e) => { e.preventDefault(); handleNav('/privacy'); }}>Privacy Policy</a>
            </li>
            <li>
              <a href="/terms" onClick={(e) => { e.preventDefault(); handleNav('/terms'); }}>Terms of Service</a>
            </li>
            <li>
              <a href="/accessibility" onClick={(e) => { e.preventDefault(); handleNav('/accessibility'); }}>Accessibility</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar: Copyright & Attribution */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <p className="footer-copy">© 2026 EduCrop. All rights reserved.</p>
          <p className="footer-credit">
            Powered by <a href="https://www.devcreationsblr.com/" target="_blank" rel="noopener noreferrer" className="dev-credit-link">Dev Creations and Solutions</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
