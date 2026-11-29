import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LandingFooter from '../components/LandingFooter';
import Header from '../components/Header';
import NetworkEcosystem from '../components/NetworkEcosystem';
import ModuleShelf3D from '../components/ModuleShelf3D';
import FeedingIndiaCta from '../components/FeedingIndiaCta';
import ExpandingFlexCards from '../components/ExpandingFlexCards';
import './Product.css';

const Product = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Enable standard page scrolling for the landing page
    document.body.style.overflow = 'auto';
    document.documentElement.style.overflow = 'auto';

    return () => {
      // Restore dashboard viewport overflow on unmount
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    };
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => {
        try {
          observer.unobserve(el);
        } catch {
          // Ignore cleanup errors if the element was already disconnected.
        }
      });
    };
  }, []);

  return (
    <div className="product-page">
      {/* Product Finder Section */}
      <section className="product-finder-new">
        <div className="product-finder-container">
          <div className="product-finder-copy reveal-on-scroll">
            <span className="product-finder-eyebrow">Our Modules</span>
            <h1>One platform<br />for better school management</h1>
            <p>
              Academics, fees, visitors, and transport.<br />
              All connected in one simple school platform.<br />
              Bring everyday school tasks into one place.<br />
              Keep staff and families connected.<br />
              Track attendance, payments, and campus visitors.<br />
              Plan routes and keep families informed.
            </p>
            <button className="product-finder-button" onClick={() => navigate('/contact')}>
              See All Products
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="product-finder-cards-wrapper reveal-on-scroll stagger-1" aria-label="EduCrop product modules">
            <ExpandingFlexCards />
          </div>
        </div>
      </section>

      {/* Network Ecosystem Pipeline (Hyperpure-style interconnected campus architecture) */}
      <NetworkEcosystem />

      {/* 3D Physics Shelf Showcase for the 4 Core Modules (Leon Vasari Physics Model) */}
      <ModuleShelf3D />

      {/* Feeding India 1:1 Matching Impact CTA Section */}
      <FeedingIndiaCta />

      {/* Footer */}
      <LandingFooter />
    </div>
  );
};

export default Product;
