import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Homepage from './pages/Homepage';
import Product from './pages/Product';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Accessibility from './pages/Accessibility';
import Tutorials from './pages/Tutorials';
import ChatBot from './components/ChatBot/ChatBot';
import './styles/global.css';
import './styles/site-polish.css';

const ScrollToTopAndRouteProgress = () => {
  const { pathname } = useLocation();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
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
  }, [pathname]);

  return navigating ? <div className="route-progress-bar" key={pathname} /> : null;
};

// Renders the floating widget on all pages
const FloatingChatWidget = () => {
  return <ChatBot />;
};

function AppContent() {
  const location = useLocation();

  const handleLoginClick = () => {
    window.location.href = 'https://org.educrop.com';
  };

  return (
    <>
      <ScrollToTopAndRouteProgress />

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
          <Route path="/tutorials" element={<Tutorials onLoginClick={handleLoginClick} />} />
          <Route path="/docs" element={<Navigate to="/tutorials" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Floating EduBot widget */}
      <FloatingChatWidget />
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
