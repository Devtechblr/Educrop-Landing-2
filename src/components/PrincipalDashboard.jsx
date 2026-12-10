import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Users, UserCheck, Wallet, ShieldCheck, Bus, CheckCircle2, AlertCircle,
  LayoutDashboard, CalendarDays, FileBarChart, Bell, ChevronDown,
} from 'lucide-react';
import './ManagementSections.css';

/*
 * "For principals & management" — shows the one-screen view a principal gets.
 * The dashboard is an illustrative preview (labelled "Sample data"), not live figures.
 */

const BENEFITS = [
  { title: 'Today at a glance', text: 'Student and staff attendance the moment the first bell rings.' },
  { title: 'Fees under control', text: 'Collected vs pending, with the defaulter list one tap away.' },
  { title: 'A safer campus', text: 'Live bus locations and every visitor logged at the gate.' },
  { title: 'Reports in seconds', text: 'Monthly attendance, fee and result reports, ready to share.' },
];

const KPIS = [
  { icon: Users, label: 'Students present', value: '92%', sub: '1,104 of 1,200', tone: 'blue' },
  { icon: UserCheck, label: 'Staff present', value: '58/60', sub: '2 on leave', tone: 'sky' },
  { icon: Wallet, label: 'Fees collected', value: '84%', sub: 'This term', tone: 'navy' },
  { icon: ShieldCheck, label: 'Visitors today', value: '14', sub: 'All verified', tone: 'blue' },
];

const WEEK = [
  { d: 'Mon', v: 88 },
  { d: 'Tue', v: 91 },
  { d: 'Wed', v: 86 },
  { d: 'Thu', v: 94 },
  { d: 'Fri', v: 92 },
  { d: 'Sat', v: 90 },
];

const BUSES = [
  { route: 'Route 2', status: 'Reached school', ok: true },
  { route: 'Route 4', status: 'On the way · 6 min', ok: true },
  { route: 'Route 7', status: 'Delayed · 12 min', ok: false },
];

const PrincipalDashboard = () => {
  const navigate = useNavigate();
  const [openBenefit, setOpenBenefit] = useState(0);

  const toggleBenefit = (index) => {
    setOpenBenefit((prev) => (prev === index ? null : index));
  };

  return (
    <section className="ms-section ms-principal" id="for-principals" aria-labelledby="ms-principal-title">
      <div className="ms-inner ms-principal-grid">
        {/* Copy */}
        <div className="ms-copy reveal-on-scroll">
          <span className="ms-eyebrow">For principals &amp; management</span>
          <h2 id="ms-principal-title" className="ms-title">
            Your whole school, <span>on one screen</span>
          </h2>
          <p className="ms-desc">
            No more chasing registers and fee ledgers. EduCrop gives principals and trustees a live
            view of attendance, fees, transport and campus safety — from the office or the phone.
          </p>

          <ul className="ms-benefits">
            {BENEFITS.map((b, index) => {
              const isOpen = openBenefit === index;
              return (
                <li key={b.title} className={isOpen ? 'is-open' : ''}>
                  <button
                    type="button"
                    className="ms-benefit-trigger"
                    onClick={() => toggleBenefit(index)}
                    aria-expanded={isOpen}
                    aria-controls={`ms-benefit-body-${index}`}
                  >
                    <CheckCircle2 size={20} className="ms-benefit-check" aria-hidden="true" />
                    <span className="ms-benefit-content">
                      <strong>{b.title}</strong>
                    </span>
                    <span className="ms-benefit-chevron" aria-hidden="true">
                      <ChevronDown size={15} />
                    </span>
                  </button>
                  <div
                    id={`ms-benefit-body-${index}`}
                    className="ms-benefit-body"
                  >
                    <div className="ms-benefit-body-inner">
                      <p className="ms-benefit-text">{b.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <button type="button" className="ms-btn ms-btn--primary" onClick={() => navigate('/contact')}>
            See it with your school's data <ArrowRight size={18} />
          </button>
        </div>

        {/* Dashboard preview */}
        <div className="ms-dash-wrap reveal-on-scroll stagger-1" aria-hidden="true">
          <span className="ms-dash-glow" />
          <div className="ms-dash">
            {/* Sidebar */}
            <aside className="ms-dash-side">
              <span className="ms-dash-logo">e</span>
              <span className="ms-dash-nav is-active"><LayoutDashboard size={15} /></span>
              <span className="ms-dash-nav"><CalendarDays size={15} /></span>
              <span className="ms-dash-nav"><Wallet size={15} /></span>
              <span className="ms-dash-nav"><Bus size={15} /></span>
              <span className="ms-dash-nav"><FileBarChart size={15} /></span>
            </aside>

            <div className="ms-dash-main">
              <div className="ms-dash-top">
                <div>
                  <strong>Good morning, Principal</strong>
                  <small>Here’s your school today</small>
                </div>
                <span className="ms-dash-sample">Sample data</span>
                <span className="ms-dash-bell"><Bell size={14} /><i /></span>
              </div>

              <div className="ms-kpis">
                {KPIS.map((k) => {
                  const Icon = k.icon;
                  return (
                    <div key={k.label} className={`ms-kpi tone-${k.tone}`}>
                      <span className="ms-kpi-icon"><Icon size={14} /></span>
                      <span className="ms-kpi-label">{k.label}</span>
                      <strong>{k.value}</strong>
                      <small>{k.sub}</small>
                    </div>
                  );
                })}
              </div>

              <div className="ms-dash-row">
                <div className="ms-panel ms-panel--chart">
                  <div className="ms-panel-head">
                    <span>Attendance this week</span>
                    <b>92% avg</b>
                  </div>
                  <div className="ms-bars">
                    {WEEK.map((w, i) => (
                      <div key={w.d} className="ms-bar-col">
                        <span
                          className="ms-bar"
                          style={{ height: `${(w.v - 70) * 3.2}%`, animationDelay: `${0.2 + i * 0.08}s` }}
                        />
                        <small>{w.d}</small>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ms-panel ms-panel--fees">
                  <div className="ms-panel-head">
                    <span>Fee collection</span>
                  </div>
                  <div className="ms-donut">
                    <svg viewBox="0 0 42 42">
                      <circle cx="21" cy="21" r="15.9" className="ms-donut-track" />
                      <circle cx="21" cy="21" r="15.9" className="ms-donut-fill" pathLength="100" />
                    </svg>
                    <span><b>84%</b><small>collected</small></span>
                  </div>
                  <div className="ms-legend">
                    <span><i className="is-paid" />Paid</span>
                    <span><i className="is-due" />Pending</span>
                  </div>
                </div>
              </div>

              <div className="ms-panel ms-panel--buses">
                <div className="ms-panel-head">
                  <span>Live transport</span>
                  <b className="ms-live"><i />Live</b>
                </div>
                <ul>
                  {BUSES.map((b) => (
                    <li key={b.route}>
                      <Bus size={13} />
                      <strong>{b.route}</strong>
                      <span className={b.ok ? 'is-ok' : 'is-late'}>
                        {b.ok ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                        {b.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalDashboard;
