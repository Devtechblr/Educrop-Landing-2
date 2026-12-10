import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Calculator,
  Home,
  LayoutGrid,
  Info,
  PlayCircle,
  MessageSquare,
  ChevronRight,
  Phone,
  MessageCircle,
  Mail,
} from 'lucide-react';
import PriceQuoteModal from './PriceQuoteModal';
import educropLogoMark from '../assets/images/educrop-logo-mark.png';
import iconGmail from '../assets/images/icon-gmail.png';
import iconPhone from '../assets/images/icon-phone.png';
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
    { name: 'Home', path: '/', icon: Home },
    { name: 'Modules', path: '/product', icon: LayoutGrid },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Tutorials', path: '/tutorials', icon: PlayCircle },
    { name: 'Contact', path: '/contact', icon: MessageSquare }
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

  // Close mobile popover on Escape key (without mutating root overflow to avoid layout flicker)
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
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
            <span className="btn-get-price-icon" aria-hidden="true">
              <Calculator size={14} strokeWidth={2.2} />
            </span>
            <span className="btn-get-price-label">Get price</span>
          </button>
        </div>

        <button
          type="button"
          className={`mobile-menu-btn ${mobileMenuOpen ? 'is-open' : ''}`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          <span className="hamburger-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      {/* ── Backdrop — outside header so position:fixed works ── */}
      <div
        className={`drawer-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* ── Floating Dropdown Sheet (Aligned 1:1 with Navbar Pill) ── */}
      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="drawer-nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <a
                key={link.name}
                href={link.path}
                className={`drawer-nav-link ${active ? 'active' : ''} ${link.highlight ? 'drawer-nav-link--highlight' : ''}`}
                onClick={(e) => handleNavClick(e, link.path)}
              >
                <span className="drawer-nav-left">
                  <span className="drawer-nav-icon-wrap" aria-hidden="true">
                    <Icon size={16} strokeWidth={2} className="drawer-nav-icon" />
                  </span>
                  <span className="drawer-nav-text">{link.name}</span>
                </span>
                <ChevronRight size={15} className="drawer-nav-chevron" aria-hidden="true" />
              </a>
            );
          })}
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
            <span className="btn-get-price-icon" aria-hidden="true">
              <Calculator size={14} strokeWidth={2.2} />
            </span>
            <span>Get price</span>
          </button>
        </div>

        <div className="drawer-contact">
          <a href="tel:+917337840612" className="drawer-quick-chip">
            <Phone size={13} strokeWidth={2.1} aria-hidden="true" />
            <span>Call us</span>
          </a>
          <a
            href="https://wa.me/917337840612"
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-quick-chip"
          >
            <MessageCircle size={13} strokeWidth={2.1} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a href="mailto:contact@educrop.com" className="drawer-quick-chip">
            <Mail size={13} strokeWidth={2.1} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>

      <PriceQuoteModal open={priceOpen} onClose={() => setPriceOpen(false)} />

    </React.Fragment>
  );
};

export default Header;
