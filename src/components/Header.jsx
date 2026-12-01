import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Calculator } from 'lucide-react';
import PriceQuoteModal from './PriceQuoteModal';
import educropLogoMark from '../assets/images/educrop-logo-mark.png';
import iconGmail from '../assets/images/icon-gmail.png';
import iconPhone from '../assets/images/icon-phone.png';
import iconWhatsapp from '../assets/images/icon-whatsapp.png';
import ShinyButton from '@/components/ui/shiny-button';
import './Header.css';

const Header = ({ floating = true }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Modules', path: '/product' },
    { name: 'About', path: '/about' },
    { name: 'Tutorials', path: '/tutorials' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleNavClick = (e, path) => {
    e.preventDefault();
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(path);
    }
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!floating) return;
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [floating]);

  // Lock ALL scroll when drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <React.Fragment>

      {/* ── Top Contact Bar (Only when not floating) ── */}
      {!floating && (
        <div className="landing-topbar">
          <a href="mailto:contact@educrop.com" className="topbar-item">
            <img src={iconGmail} alt="Email" className="header-contact-img" /> contact@educrop.com
          </a>
          <a href="tel:+917337840612" className="topbar-item">
            <img src={iconPhone} alt="Phone" className="header-contact-img" /> +91 73378 40612
          </a>
        </div>
      )}

      {/* ── Header Bar (Normal Sticky OR Floating Capsule) ── */}
      <header className={`landing-header ${floating ? 'landing-header--floating' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="landing-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="floating-brand-group">
            <img src={educropLogoMark} alt="EduCrop" className="landing-logo-mark" />
            <span className="landing-logo-text">
              <span className="brand-edu">edu</span>
              <span className="brand-crop">crop</span>
            </span>
          </div>
        </div>

        <nav className="landing-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className={`nav-link ${isActive(link.path) ? 'active' : ''} ${link.highlight ? 'nav-link--highlight' : ''}`}
              onClick={(e) => handleNavClick(e, link.path)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="landing-auth">
          <ShinyButton
            label="Schedule Demo"
            onClick={() => navigate('/contact')}
            className="btn-schedule-demo-shiny"
            fillColor="#00226b"
            accentColor="#3b82f6"
            accentSoftColor="#60a5fa"
            cornerRadius={9999}
          />
          <button type="button" className="btn-get-price" onClick={() => setPriceOpen(true)}>
            <Calculator size={15} aria-hidden="true" />
            Get price
          </button>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation menu">
          <Menu size={22} />
        </button>
      </header>

      {/* ── Backdrop — outside header so position:fixed works ── */}
      <div
        className={`drawer-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* ── Slide-in Drawer — outside header so position:fixed works ── */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>

        <div className="drawer-header">
          <div className="drawer-logo" onClick={() => { navigate('/'); setMobileMenuOpen(false); }}>
            <div className="floating-brand-group">
              <img src={educropLogoMark} alt="EduCrop" className="landing-logo-mark" />
              <span className="landing-logo-text">
                <span className="brand-edu">edu</span>
                <span className="brand-crop">crop</span>
              </span>
            </div>
          </div>
          <button className="drawer-close-btn" onClick={() => setMobileMenuOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="drawer-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className={`drawer-nav-link ${isActive(link.path) ? 'active' : ''} ${link.highlight ? 'drawer-nav-link--highlight' : ''}`}
              onClick={(e) => handleNavClick(e, link.path)}
            >
              {link.name}
              {isActive(link.path) && <span className="drawer-active-dot" />}
            </a>
          ))}
        </nav>

        <div className="drawer-login-wrap">
          <ShinyButton
            label="Schedule Demo"
            onClick={() => { navigate('/contact'); setMobileMenuOpen(false); }}
            className="drawer-demo-btn-shiny"
            fillColor="#00226b"
            accentColor="#3b82f6"
            accentSoftColor="#60a5fa"
            cornerRadius={9999}
          />
          <button
            type="button"
            className="drawer-get-price"
            onClick={() => { setMobileMenuOpen(false); setPriceOpen(true); }}
          >
            <Calculator size={16} aria-hidden="true" />
            Get price
          </button>
        </div>

        <div className="drawer-contact">
          <p className="drawer-contact-label">CONTACT</p>
          <a href="mailto:contact@educrop.com" className="drawer-contact-item">
            <img src={iconGmail} alt="Email" className="header-contact-img" /> contact@educrop.com
          </a>
          <a href="mailto:info@devcreationsblr.com" className="drawer-contact-item">
            <img src={iconGmail} alt="Email" className="header-contact-img" /> info@devcreationsblr.com
          </a>
          <a href="tel:+917337840612" className="drawer-contact-item">
            <img src={iconPhone} alt="Phone" className="header-contact-img" /> +91 73378 40612
          </a>
          <a href="https://wa.me/917337840612" target="_blank" rel="noopener noreferrer" className="drawer-contact-item">
            <img src={iconWhatsapp} alt="WhatsApp" className="header-contact-img" /> WhatsApp Support
          </a>
        </div>

      </div>

      <PriceQuoteModal open={priceOpen} onClose={() => setPriceOpen(false)} />

    </React.Fragment>
  );
};

export default Header;
