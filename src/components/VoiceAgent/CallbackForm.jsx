import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react';
import { PHONE } from './voiceCopy';

const TIMES = ['As soon as possible', 'Morning (9 am to 12 pm)', 'Afternoon (12 to 4 pm)', 'Evening (4 to 7 pm)'];

function cleanPhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/** Ask for a call back. Sent to the EduCrop team by the site's contact function. */
export default function CallbackForm({ language, onBack }) {
  const [form, setForm] = useState({ name: '', phone: '', school: '', time: TIMES[0], consent: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const phone = cleanPhone(form.phone);
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!phone) found.phone = 'Please enter a 10-digit mobile number.';
    if (!form.consent) found.consent = 'Please tick this so we may call you.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const res = await fetch('/.netlify/functions/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: 'callback',
          contactPerson: form.name.trim(),
          contactNo: `+91 ${phone}`,
          organizationName: form.school.trim(),
          preferredTime: form.time,
          language: language.id,
          callConsent: true,
        }),
      });
      const json = await res.json().catch(() => ({}));
      setStatus(res.ok && json.success ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="va-done" role="status">
        <CheckCircle size={40} aria-hidden="true" />
        <h3>Request sent</h3>
        <p>The EduCrop team will call you on +91 {cleanPhone(form.phone)}.</p>
        <button type="button" className="va-secondary" onClick={onBack}>Done</button>
      </div>
    );
  }

  return (
    <form className="va-form" onSubmit={submit} noValidate>
      <button type="button" className="va-back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> Back
      </button>
      <label className="va-field">
        <span>Your name</span>
        <input value={form.name} onChange={set('name')} autoComplete="name" maxLength={120} aria-invalid={Boolean(errors.name)} />
        {errors.name && <em>{errors.name}</em>}
      </label>
      <label className="va-field">
        <span>Mobile number</span>
        <input value={form.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={18} placeholder="98765 43210" aria-invalid={Boolean(errors.phone)} />
        {errors.phone && <em>{errors.phone}</em>}
      </label>
      <label className="va-field">
        <span>School or college (optional)</span>
        <input value={form.school} onChange={set('school')} autoComplete="organization" maxLength={200} />
      </label>
      <label className="va-field">
        <span>Best time to call</span>
        <select value={form.time} onChange={set('time')}>
          {TIMES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="va-consent">
        <input type="checkbox" checked={form.consent} onChange={set('consent')} />
        <span>EduCrop may call me on this number about my enquiry. The call may use an AI voice assistant.</span>
      </label>
      {errors.consent && <em className="va-form-error">{errors.consent}</em>}
      {status === 'error' && (
        <p className="va-form-error" role="alert">
          That didn’t go through. Please try again, or call <a href={PHONE.href}>{PHONE.display}</a>.
        </p>
      )}
      <button type="submit" className="va-primary" disabled={status === 'sending'}>
        {status === 'sending' ? <><Loader2 size={16} className="va-spin" aria-hidden="true" /> Sending…</> : 'Request a call back'}
      </button>
    </form>
  );
}
