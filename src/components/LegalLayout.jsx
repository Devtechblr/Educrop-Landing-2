import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, Accessibility as AccessibilityIcon, ArrowRight } from 'lucide-react';
import LandingFooter from './LandingFooter';
import { LEGAL } from '../data/legal';
import './LegalLayout.css';



const RELATED = [
  { to: '/privacy', label: 'Privacy Policy', icon: ShieldCheck },
  { to: '/terms', label: 'Terms of Service', icon: FileText },
  { to: '/accessibility', label: 'Accessibility Statement', icon: AccessibilityIcon },
];

/**
 * Shared layout for the legal pages: light hero, plain-language summary,
 * sticky "On this page" index and numbered sections.
 */
const LegalLayout = ({ path, eyebrow, title, intro, summary, sections, pageTitle }) => {
  useEffect(() => {
    document.title = `${pageTitle || title} · EduCrop`;
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  }, [pageTitle, title]);

  return (
    <div className="legal-page">
      <section className="lg-hero">
        <span className="lg-hero-dots" aria-hidden="true" />
        <div className="lg-wrap">
          <span className="lg-eyebrow">{eyebrow}</span>
          <h1 className="lg-title">{title}</h1>
          <p className="lg-intro">{intro}</p>
          <p className="lg-meta">Last updated: <b>{LEGAL.updated}</b></p>
        </div>
      </section>

      <div className="lg-wrap lg-body">
        <aside className="lg-toc" aria-label="On this page">
          <p className="lg-toc-title">On this page</p>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}><span>{i + 1}</span>{s.title}</a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="lg-content">
          {summary && (
            <div className="lg-summary">
              <p className="lg-summary-title">In short</p>
              <ul>
                {summary.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="lg-section">
              <h2><span>{i + 1}.</span> {s.title}</h2>
              {s.content}
            </section>
          ))}

          <nav className="lg-related" aria-label="Other legal documents">
            {RELATED.filter((r) => r.to !== path).map((r) => {
              const Icon = r.icon;
              return (
                <Link key={r.to} to={r.to} className="lg-related-link">
                  <span className="lg-related-icon"><Icon size={18} /></span>
                  <span>{r.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>
        </article>
      </div>

      <LandingFooter />
    </div>
  );
};

/* Contact block reused at the end of each document */
export const LegalContact = ({ grievance = false }) => (
  <address className="lg-contact">
    <b>{grievance ? LEGAL.grievanceOfficer : LEGAL.company}</b>
    <span>{LEGAL.address}</span>
    <span>Email: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a></span>
    <span>Phone: <a href="tel:+917337840612">{LEGAL.phone}</a></span>
  </address>
);

export default LegalLayout;
