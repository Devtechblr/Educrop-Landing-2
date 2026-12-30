import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import Product from './pages/Product';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Accessibility from './pages/Accessibility';
import Docs from './pages/Docs';
import VoiceAgent from './components/VoiceAgent/VoiceAgent';
import './styles/global.css';
import './styles/site-polish.css';

const ScrollToTopAndRouteProgress = ({ lenisRef }) => {
  const { pathname, hash } = useLocation();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -20 });
        else target.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    const startTimer = setTimeout(() => {
      setNavigating(true);
    }, 0);
    const endTimer = setTimeout(() => {
      setNavigating(false);
    }, 550);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [pathname, hash, lenisRef]);

  return navigating ? <div className="route-progress-bar" key={pathname} /> : null;
};

function AppContent() {
  const location = useLocation();
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.055,
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleLoginClick = () => {
    window.location.href = 'https://org.educrop.com';
  };

  return (
    <>
      <ScrollToTopAndRouteProgress lenisRef={lenisRef} />

      {/* Permanent, rock-solid floating navbar that stays continuous across all pages */}
      <Header onLoginClick={handleLoginClick} floating={true} />

      {/* Silky smooth animated page transition wrapper */}
      <div key={location.pathname} className="page-transition-wrapper">
        <Routes location={location}>
          <Route path="/" element={<Homepage onLoginClick={handleLoginClick} />} />
          <Route path="/product" element={<Product onLoginClick={handleLoginClick} />} />
          <Route path="/about" element={<About onLoginClick={handleLoginClick} />} />
          <Route path="/contact" element={<Contact onLoginClick={handleLoginClick} />} />
          <Route path="/privacy" element={<Privacy onLoginClick={handleLoginClick} />} />
          <Route path="/terms" element={<Terms onLoginClick={handleLoginClick} />} />
          <Route path="/accessibility" element={<Accessibility onLoginClick={handleLoginClick} />} />
          <Route path="/tutorials" element={<Docs onLoginClick={handleLoginClick} />} />
          <Route path="/docs" element={<Navigate to="/tutorials" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Floating "Talk to us" voice agent, on every page */}
      <VoiceAgent />
    </>
  );
}

function App() {
  useEffect(() => {
    // Unregister any active service workers and clear cache storage so that code changes take effect immediately in dev
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister();
          console.log('PWA: Service Worker unregistered to load fresh assets');
        }
      });
    }
    if ('caches' in window) {
      caches.keys().then((names) => {
        for (const name of names) {
          caches.delete(name);
          console.log('PWA: Cache cleared:', name);
        }
      });
    }
  }, []);

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
