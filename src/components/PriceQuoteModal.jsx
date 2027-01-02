import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, Calculator, BookOpen, Receipt, Bus, ShieldCheck, Users, Check, MessageCircle, ArrowRight, Sparkles, Crown, Lock } from 'lucide-react';
import { fetchPricing } from '../services/pricingApi';
import './PriceQuoteModal.css';

const WHATSAPP_NUMBER = '917337840612';

/*
 * Price source
 * ────────────
 * The EduCrop pricing API (src/services/pricingApi.js) supplies the size tier,
 * per-student rate, minimum annual fee, multi-year discounts and the full / 2 / 3
 * instalment plans with due dates. Only GST is added on top:
 *   • GST 18% (the API's own tax is used whenever it is enabled)
 * If the API cannot be reached, the built-in pricing below is used instead.
 * It is a copy of the API's rules, so update it when the API's prices change
 * (also VoiceAgent/intake.js, voiceLines.json and chatbot-service/knowledge):
 *   tiers: see TIERS · minimum ₹15,000 · 2 years −10%, 3 years −15% (prepaid)
 *   module shares AMS 35% · RMS 30% · TMS 25% · VMS 10%, +15% for fewer than 4
 *   instalments +₹5 / +₹10 per student
 */
const MODULES = [
  { code: 'AMS', name: 'Academics', icon: BookOpen, share: 0.35 },
  { code: 'RMS', name: 'Fees & receipts', icon: Receipt, share: 0.3 },
  { code: 'TMS', name: 'Transport', icon: Bus, share: 0.25 },
  { code: 'VMS', name: 'Visitor safety', icon: ShieldCheck, share: 0.1 },
];

/*
 * SMS (Staff Management) is billed per staff member, not per student. The pricing
 * API does not offer it yet, so it is kept out of MODULES: the staff count is
 * collected and sent with the quote request, but it is never sent to the API and
 * never changes the total. Once the API has a rate, pass `staff` to fetchPricing.
 */
const SMS_MODULE = { code: 'SMS', name: 'Staff management' };
const STAFF_PRESETS = [20, 50, 100, 200];

// Pro cannot be bought on its own here: it is free once every module, SMS included, is picked
const PRO_MODULE = { code: 'PRO', name: 'Events + Voice Buddy' };
const ALL_MODULES_COUNT = MODULES.length + 1; // + SMS

const TIERS = [
  { max: 500, rate: 180, label: 'Up to 500' },
  { max: 1000, rate: 150, label: '501 – 1,000' },
  { max: 1500, rate: 110, label: '1,001 – 1,500' },
  { max: 2000, rate: 100, label: '1,501 – 2,000' },
  { max: 2500, rate: 90, label: '2,001 – 2,500' },
  { max: 3000, rate: 85, label: '2,501 – 3,000' },
  { max: Infinity, rate: 80, label: '3,000+' },
];

const A_LA_CARTE_PREMIUM = 0.15;
const MIN_ANNUAL_FEE = 15000;
const GST_RATE = 0.18;
const API_DEBOUNCE_MS = 400;

const TERMS = [
  { years: 1, label: '1 year', discount: 0 },
  { years: 2, label: '2 years', discount: 0.1 },
  { years: 3, label: '3 years', discount: 0.15 },
];

const PLANS = [
  { n: 1, label: 'Pay in full', extra: 0 },
  { n: 2, label: '2 instalments', extra: 5 },
  { n: 3, label: '3 instalments', extra: 10 },
];

const SIZE_PRESETS = [200, 500, 1000, 2000];

const tierFor = (n) => TIERS.find((t) => n <= t.max);
const inr = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;
const inrRate = (v) => {
  const r = Math.round(v * 100 + 1e-6) / 100;
  return `₹${Number.isInteger(r) ? r.toLocaleString('en-IN') : r.toFixed(2)}`;
};
const shortDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const PriceQuoteModal = ({ open, onClose }) => {
  const navigate = useNavigate();
  const [students, setStudents] = useState('');
  const [selected, setSelected] = useState(() => MODULES.map((m) => m.code));
  const [smsOn, setSmsOn] = useState(false);
  const [staff, setStaff] = useState('');
  const staffInputRef = useRef(null);
  const [years, setYears] = useState(1);
  const [planN, setPlanN] = useState(1);
  const [api, setApi] = useState({ status: 'idle', key: '', data: null });
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Ask for the staff count as soon as SMS is picked
  useEffect(() => {
    if (smsOn) staffInputRef.current?.focus();
  }, [smsOn]);

  const count = parseInt(students, 10) || 0;
  const staffCount = parseInt(staff, 10) || 0;
  const valid = count > 0 && selected.length > 0;
  const smsReady = smsOn && staffCount > 0;
  const smsOnly = smsReady && selected.length === 0;
  const pickedCount = selected.length + (smsOn ? 1 : 0);
  const proFree = pickedCount === ALL_MODULES_COUNT;
  const canSend = smsOn ? smsReady && (valid || smsOnly) : valid;
  const requestKey = `${count}|${[...selected].sort().join(',')}`;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onCloseRef.current?.(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Fetch the live price (debounced while the visitor types)
  useEffect(() => {
    if (!open || !valid) return undefined;
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetchPricing({ students: count, modules: selected }, ctrl.signal)
        .then((data) => setApi({ status: 'ok', key: requestKey, data }))
        .catch((err) => {
          if (ctrl.signal.aborted) return;
          console.warn(err.message || err); // falls back to built-in pricing
          setApi({ status: 'error', key: requestKey, data: null });
        });
    }, API_DEBOUNCE_MS);
    return () => { clearTimeout(t); ctrl.abort(); };
    // requestKey captures count + selected
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, valid, requestKey]);

  if (!open) return null;

  const toggle = (code) =>
    setSelected((s) => (s.includes(code) ? s.filter((c) => c !== code) : [...s, code]));

  const selectEverything = () => {
    setSelected(MODULES.map((m) => m.code));
    setSmsOn(true);
  };

  const chooseYears = (y) => {
    setYears(y);
    if (y > 1) setPlanN(1); // multi-year contracts are prepaid
  };

  // ── Calculation ──
  const plan = PLANS.find((p) => p.n === planN);
  const effectivePlanN = years === 1 ? planN : 1;
  const allFour = selected.length === MODULES.length;
  const live = valid && api.status === 'ok' && api.key === requestKey ? api.data : null;
  // Contract discounts come from the API when it has answered
  const terms = TERMS.map((t) => {
    const pct = live?.terms?.find((x) => x.years === t.years)?.discountPct;
    return typeof pct === 'number' ? { ...t, discount: pct / 100 } : t;
  });
  const term = terms.find((t) => t.years === years);
  // Still waiting for an answer for the current inputs
  const updating = valid && api.key !== requestKey;

  // Built-in pricing (fallback, and for module tags / tier table)
  const tier = count > 0 ? tierFor(count) : null;
  const premium = allFour ? 1 : 1 + A_LA_CARTE_PREMIUM;
  const modulePrice = (m) => (tier ? tier.rate * m.share * premium : 0);
  const localModulesRate = MODULES.filter((m) => selected.includes(m.code)).reduce((sum, m) => sum + modulePrice(m), 0);

  let tierLabel = tier ? `${tier.label} students` : '';
  let baseRate = localModulesRate; // per student, before instalment fee
  let instalmentFee = valid && years === 1 ? plan.extra : 0; // per student
  let yearlyRaw = (baseRate + instalmentFee) * count;
  let schedule = null; // [{ n, amount, dueDate }]
  let taxRate = GST_RATE;
  let minFee = MIN_ANNUAL_FEE;

  if (live) {
    const opt = live.options.find((o) => o.installmentCount === effectivePlanN) || live.options[0];
    tierLabel = live.tier;
    baseRate = live.perStudentPerYear;
    instalmentFee = count ? (opt.surcharge || 0) / count : 0;
    yearlyRaw = opt.gross + (opt.surcharge || 0); // before the minimum fee
    if (typeof live.minimumAnnualFee === 'number') minFee = live.minimumAnnualFee;
    schedule = opt.installments;
    if (live.tax?.enabled && typeof live.tax.percent === 'number') taxRate = live.tax.percent / 100;
  }

  const perStudent = baseRate + instalmentFee;
  const minApplied = valid && yearlyRaw < minFee;
  const yearly = valid ? Math.max(yearlyRaw, minFee) : 0;
  const contractTotal = yearly * years * (1 - term.discount);
  const saving = yearly * years * term.discount;
  const gst = contractTotal * taxRate;

  // Instalment amounts: the API's schedule when there is one, otherwise an even split
  const instalments = years > 1
    ? [{ n: 1, amount: contractTotal }]
    : schedule
      ? schedule
      : Array.from({ length: plan.n }, (_, i) => ({ n: i + 1, amount: contractTotal / plan.n }));

  const upgradeGap = tier && !allFour ? tier.rate - localModulesRate : 0;

  const moduleList = [...MODULES.filter((m) => selected.includes(m.code)), ...(smsOn ? [SMS_MODULE] : [])]
    .map((m) => `${m.code} (${m.name})`)
    .join(', ');
  const summary = [
    smsOnly && !count ? null : `Students: ${count || '-'}`,
    smsOn ? `Staff: ${staffCount || '-'}` : null,
    `Modules: ${moduleList || '-'}`,
    proFree ? `Pro (${PRO_MODULE.name}): Free with all modules` : null,
    `Contract: ${term.label}${term.discount ? ` (${Math.round(term.discount * 100)}% off, prepaid)` : ''}`,
    years === 1 ? `Payment: ${plan.label}` : null,
    valid ? `Estimate: ${inr(contractTotal)} + GST${years > 1 ? ` for ${years} years` : ' per year'}${smsOn ? ' (SMS not included)' : ''}` : null,
    smsOn ? 'SMS price: to be confirmed' : null,
  ].filter(Boolean).join('\n');

  const sendWhatsApp = () => {
    const text = `Hi EduCrop, I'd like to confirm a price quote for our school.\n${summary}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const sendForm = () => {
    const prefillState = {
      quoteId: Date.now(),
      studentCount: count > 0 ? String(count) : '',
      message: valid || smsReady
        ? `Price quote request\n${summary}`
        : selected.length > 0 || smsOn
          ? `Price quote request\nModules: ${moduleList}${proFree ? `\nPro (${PRO_MODULE.name}): Free with all modules` : ''}\nContract: ${term.label}`
          : '',
    };
    onClose();
    navigate('/contact', { state: prefillState });
  };

  return createPortal(
    <div className="pq-backdrop" onClick={onClose} role="presentation" data-lenis-prevent>
      <div
        className="pq-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pq-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="pq-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="pq-head">
          <span className="pq-icon"><Calculator size={20} /></span>
          <div>
            <h2 id="pq-title">Price calculator</h2>
            <p>Enter your student count and pick your modules — your price updates instantly. Bigger schools pay less per student.</p>
          </div>
        </div>

        {/* Students */}
        <label className="pq-label" htmlFor="pq-students">How many students?</label>
        <input
          id="pq-students"
          className="pq-input"
          type="number"
          inputMode="numeric"
          min="1"
          placeholder="e.g. 800"
          value={students}
          onChange={(e) => setStudents(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
        />
        <div className="pq-presets">
          {SIZE_PRESETS.map((n) => (
            <button
              key={n}
              type="button"
              className={`pq-chip ${count === n ? 'is-on' : ''}`}
              onClick={() => setStudents(String(n))}
            >
              {n.toLocaleString('en-IN')}
            </button>
          ))}
        </div>

        {/* Modules */}
        <span className="pq-label">Which modules?</span>
        <div className="pq-modules">
          {MODULES.map((m) => {
            const Icon = m.icon;
            const on = selected.includes(m.code);
            return (
              <button
                key={m.code}
                type="button"
                className={`pq-module ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                onClick={() => toggle(m.code)}
              >
                <span className="pq-module-icon"><Icon size={16} /></span>
                <span className="pq-module-text">
                  <b>{m.code}{tier && !live && <em className="pq-module-price">{inrRate(modulePrice(m))}</em>}</b>
                  <small>{m.name}</small>
                </span>
                <span className="pq-check">{on && <Check size={12} strokeWidth={3} />}</span>
              </button>
            );
          })}

          {/* SMS: priced per staff member, so it asks for a staff count */}
          <button
            type="button"
            className={`pq-module ${smsOn ? 'is-on' : ''}`}
            aria-pressed={smsOn}
            aria-expanded={smsOn}
            aria-controls="pq-staff-panel"
            onClick={() => setSmsOn((v) => !v)}
          >
            <span className="pq-module-icon"><Users size={16} /></span>
            <span className="pq-module-text">
              <b>{SMS_MODULE.code}</b>
              <small>{SMS_MODULE.name}</small>
            </span>
            <span className="pq-check">{smsOn && <Check size={12} strokeWidth={3} />}</span>
          </button>

          {smsOn && (
            <div className="pq-staff" id="pq-staff-panel">
              <label className="pq-label" htmlFor="pq-staff">How many teachers &amp; staff?</label>
              <input
                id="pq-staff"
                ref={staffInputRef}
                className="pq-input"
                type="number"
                inputMode="numeric"
                min="1"
                placeholder="e.g. 50"
                value={staff}
                onChange={(e) => setStaff(e.target.value.replace(/[^0-9]/g, '').slice(0, 5))}
              />
              <div className="pq-presets">
                {STAFF_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`pq-chip ${staffCount === n ? 'is-on' : ''}`}
                    onClick={() => setStaff(String(n))}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pro: unlocks by itself, free, when every module is picked */}
          <button
            type="button"
            className={`pq-module pq-pro ${proFree ? 'is-on' : ''}`}
            aria-disabled={proFree}
            aria-describedby="pq-pro-hint"
            onClick={proFree ? undefined : selectEverything}
          >
            <span className="pq-module-icon"><Crown size={16} /></span>
            <span className="pq-module-text">
              <b>{PRO_MODULE.code}{proFree && <em className="pq-pro-tag">FREE</em>}</b>
              <small>{PRO_MODULE.name}</small>
            </span>
            {proFree
              ? <span className="pq-check"><Check size={12} strokeWidth={3} /></span>
              : <Lock size={15} className="pq-pro-lock" aria-hidden="true" />}
          </button>

          <p className="pq-pro-hint" id="pq-pro-hint">
            {proFree
              ? 'Pro is included free with all modules'
              : `Select all ${ALL_MODULES_COUNT} modules to get Pro free · ${pickedCount} of ${ALL_MODULES_COUNT}`}
          </p>
        </div>

        {tier && !allFour && selected.length > 0 && (
          <button type="button" className="pq-upsell" onClick={() => setSelected(MODULES.map((m) => m.code))}>
            <Sparkles size={14} aria-hidden="true" />
            <span>
              Get <b>all 4 student modules</b> for the best per-student price
              {!live && upgradeGap > 0 && <> — just {inrRate(upgradeGap)} more</>}
            </span>
          </button>
        )}

        {/* Contract length */}
        <span className="pq-label">Contract length</span>
        <div className="pq-plans">
          {terms.map((t) => (
            <button
              key={t.years}
              type="button"
              aria-pressed={years === t.years}
              className={`pq-plan ${years === t.years ? 'is-on' : ''}`}
              onClick={() => chooseYears(t.years)}
            >
              <b>{t.label}</b>
              <small>{t.discount ? `Save ${Math.round(t.discount * 100)}%` : 'Standard'}</small>
            </button>
          ))}
        </div>

        {/* Payment plan (1-year only) */}
        <span className="pq-label">
          How would you like to pay?
          {years > 1 && <em className="pq-label-hint">Multi-year plans are paid upfront</em>}
        </span>
        <div className="pq-plans">
          {PLANS.map((p) => {
            const locked = years > 1 && p.n > 1;
            return (
              <button
                key={p.n}
                type="button"
                aria-pressed={planN === p.n}
                disabled={locked}
                className={`pq-plan ${planN === p.n ? 'is-on' : ''}`}
                onClick={() => setPlanN(p.n)}
              >
                <b>{p.n === 1 ? 'Full' : `${p.n}×`}</b>
                <small>{p.extra ? `+₹${p.extra}/student` : 'Best price'}</small>
              </button>
            );
          })}
        </div>

        {/* Live estimate */}
        <div className={`pq-estimate ${valid || smsOnly ? 'is-ready' : ''} ${updating ? 'is-updating' : ''}`} aria-live="polite">
          {valid ? (
            <>
              <div className="pq-est-source">
                <span className={`pq-dot ${live ? 'is-live' : ''}`} />
                {updating ? 'Updating price…' : live ? 'Live price' : 'Estimated price'}
              </div>
              <div className="pq-est-row">
                <span>{smsOn ? 'Student modules' : 'Modules'} ({selected.length} of 4){!allFour && !live && ' · à la carte'}</span>
                <b>{inrRate(baseRate)}</b>
              </div>
              {instalmentFee > 0 && (
                <div className="pq-est-row">
                  <span>{plan.label} fee</span>
                  <b>+{inrRate(instalmentFee)}</b>
                </div>
              )}
              <div className="pq-est-row pq-est-row--strong">
                <span>Price per student / year</span>
                <b>{inrRate(perStudent)}</b>
              </div>
              {minApplied && (
                <div className="pq-est-row">
                  <span>Minimum annual fee applies</span>
                  <b>{inr(minFee)}/yr</b>
                </div>
              )}
              {saving > 0 && (
                <div className="pq-est-row pq-est-row--save">
                  <span>{term.label} prepaid discount</span>
                  <b>−{inr(saving)}</b>
                </div>
              )}
              {smsOn && (
                <div className="pq-est-row">
                  <span>SMS{smsReady ? ` · ${staffCount.toLocaleString('en-IN')} staff` : ''}</span>
                  <b className="pq-est-note">{smsReady ? 'Price on request' : 'Enter staff count'}</b>
                </div>
              )}
              {proFree && (
                <div className="pq-est-row">
                  <span>Pro · {PRO_MODULE.name}</span>
                  <b className="pq-est-note pq-est-free">FREE</b>
                </div>
              )}
              <div className="pq-est-row pq-est-row--total">
                <span>
                  {years > 1 ? `Total for ${years} years` : 'Total per year'}
                  <small>
                    {years > 1
                      ? `${inr(contractTotal / years)} per year · paid upfront`
                      : minApplied
                        ? `Minimum fee (${count.toLocaleString('en-IN')} × ${inrRate(perStudent)} = ${inr(yearlyRaw)})`
                        : `${count.toLocaleString('en-IN')} students × ${inrRate(perStudent)}`}
                  </small>
                </span>
                <strong>{inr(contractTotal)}</strong>
              </div>
              {years === 1 && plan.n > 1 && (
                <ol className="pq-schedule">
                  {instalments.map((it) => (
                    <li key={it.n}>
                      <span>Instalment {it.n}{it.dueDate ? ` · due ${shortDate(it.dueDate)}` : ''}</span>
                      <b>{inr(it.amount)}</b>
                    </li>
                  ))}
                </ol>
              )}
              <p className="pq-est-tier">
                + {Math.round(taxRate * 100)}% GST ({inr(gst)}) · {inr(contractTotal + gst)} incl. GST · {tierLabel}
                {smsOn && ' · SMS not included'}
              </p>
            </>
          ) : smsOnly ? (
            <div className="pq-est-row pq-est-row--strong">
              <span>SMS · {staffCount.toLocaleString('en-IN')} staff</span>
              <b className="pq-est-note">Price on request</b>
            </div>
          ) : (
            <p className="pq-est-empty">Your price will appear here.</p>
          )}
        </div>

        {!live && (
          <>
            <ul className="pq-tiers" aria-label="Price per student per year for all modules">
              {TIERS.map((t) => (
                <li key={t.label} className={tier === t ? 'is-on' : ''}>
                  <span>{t.label}</span>
                  <b>{inr(t.rate)}</b>
                </li>
              ))}
            </ul>
            <p className="pq-fine">AMS, RMS, TMS &amp; VMS together, per student / year, GST extra · Minimum {inr(MIN_ANNUAL_FEE)} per year</p>
          </>
        )}

        <div className="pq-actions">
          <button type="button" className="pq-btn pq-btn--wa" disabled={!canSend} onClick={sendWhatsApp}>
            <MessageCircle size={17} /> Confirm on WhatsApp
          </button>
          <button type="button" className="pq-btn pq-btn--ghost" onClick={sendForm}>
            Request by form <ArrowRight size={16} />
          </button>
        </div>
        <p className="pq-note">
          {smsOn && !smsReady
            ? 'Enter your staff count to include SMS.'
            : smsOnly
              ? 'Our team will confirm your SMS price.'
              : valid
                ? 'This is an estimate — our team will confirm your final quote.'
                : 'Enter your student count and pick at least one module.'}
        </p>
      </div>
    </div>,
    document.body,
  );
};

export default PriceQuoteModal;
