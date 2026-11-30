import React from 'react';
import { Lock, KeyRound, Fingerprint, DatabaseBackup, Activity, Headphones, Cloud } from 'lucide-react';
import './ManagementSections.css';

/*
 * "Your data is safe" — every claim here comes from the Contact page FAQ.
 */
const ITEMS = [
  { icon: Lock, title: 'AES-256 encryption', text: 'Student and school data encrypted at rest and in transit.' },
  { icon: KeyRound, title: 'Role-based access', text: 'Principals, teachers, accountants and parents see only what they should.' },
  { icon: Fingerprint, title: 'Multi-factor login', text: 'An extra layer of protection on every account.' },
  { icon: DatabaseBackup, title: 'Daily automatic backups', text: 'Your records are backed up to the cloud every day.' },
  { icon: Activity, title: '99.9% uptime', text: 'Available whenever your staff and parents need it.' },
  { icon: Headphones, title: '24/7 priority support', text: 'WhatsApp, phone and email, with a dedicated account manager.' },
];

const TrustSecurity = () => (
  <section className="ms-section ms-trust" id="data-security" aria-labelledby="ms-trust-title">
    <span className="ms-trust-grid-bg" aria-hidden="true" />
    <div className="ms-inner">
      <div className="ms-head reveal-on-scroll">
        <span className="ms-eyebrow ms-eyebrow--dark">Security &amp; reliability</span>
        <h2 id="ms-trust-title" className="ms-title ms-title--light">
          Your school’s data is <span>safe with us</span>
        </h2>
        <p className="ms-desc ms-desc--light">
          Student records, fee details and parent contacts are some of the most sensitive data a
          school holds. We protect them like our own.
        </p>
      </div>

      <div className="ms-trust-grid">
        {ITEMS.map((it, i) => {
          const Icon = it.icon;
          return (
            <div key={it.title} className={`ms-trust-card reveal-on-scroll stagger-${(i % 3) + 1}`}>
              <span className="ms-trust-icon"><Icon size={20} /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          );
        })}
      </div>

      <p className="ms-trust-note reveal-on-scroll">
        <Cloud size={16} aria-hidden="true" />
        100% cloud-hosted — no local servers or special hardware needed. Works on web, Android and iOS.
      </p>
    </div>
  </section>
);

export default TrustSecurity;
