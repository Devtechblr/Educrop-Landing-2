import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Presentation, DatabaseZap, GraduationCap, Rocket } from 'lucide-react';
import './ManagementSections.css';

/*
 * "Go live in 7 days" — the onboarding path, taken from the Contact FAQ and Docs:
 * 3–7 working days, data migration from spreadsheets, on-site + virtual staff training.
 */
const STEPS = [
  {
    icon: Presentation,
    when: 'Day 1',
    title: 'Live demo',
    text: 'A walkthrough for your management, tailored to your school’s size and workflows.',
  },
  {
    icon: DatabaseZap,
    when: 'Day 2–3',
    title: 'We move your data',
    text: 'Students, staff, classes and fee schedules imported from your spreadsheets or old software.',
  },
  {
    icon: GraduationCap,
    when: 'Day 4–6',
    title: 'Staff training',
    text: 'On-site and online sessions for admin and teaching staff, so everyone is confident.',
  },
  {
    icon: Rocket,
    when: 'Day 7',
    title: 'Go live',
    text: 'Parents get the app, and your team gets a dedicated account manager and 24/7 support.',
  },
];

const GoLiveTimeline = () => {
  const navigate = useNavigate();

  return (
    <section className="ms-section ms-timeline" id="go-live" aria-labelledby="ms-timeline-title">
      <div className="ms-inner">
        <div className="ms-head reveal-on-scroll">
          <span className="ms-eyebrow">Switching is easy</span>
          <h2 id="ms-timeline-title" className="ms-title">
            From registers to <span>live in 7 days</span>
          </h2>
          <p className="ms-desc">
            No servers, no hardware, no disruption to classes. Our implementation team does the heavy
            lifting — most schools are fully onboarded within 3 to 7 working days.
          </p>
        </div>

        <ol className="ms-steps">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className={`ms-step reveal-on-scroll stagger-${Math.min(i + 1, 4)}`}>
                <span className="ms-step-num" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="ms-step-when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="ms-timeline-cta reveal-on-scroll">
          <button type="button" className="ms-btn ms-btn--primary" onClick={() => navigate('/contact')}>
            Book your demo <ArrowRight size={18} />
          </button>
          <a className="ms-btn ms-btn--ghost" href="https://wa.me/917337840612" target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default GoLiveTimeline;
