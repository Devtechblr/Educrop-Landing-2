import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { spokenDigits, toMobile } from './intake';

/** Type the mobile number instead of saying it. The tick appears once it is complete. */
export default function PhoneInput({ label, lang, onSubmit }) {
  const [value, setValue] = useState('');
  const phone = toMobile(spokenDigits(value));

  const submit = (e) => {
    e.preventDefault();
    if (phone) onSubmit(phone);
  };

  return (
    <form className="va-phone" onSubmit={submit}>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        maxLength={18}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={label}
        aria-label={label}
        lang={lang}
      />
      <button type="submit" disabled={!phone} aria-label="OK"><Check size={20} aria-hidden="true" /></button>
    </form>
  );
}
