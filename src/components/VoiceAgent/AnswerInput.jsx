import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { spokenDigits, toMobile } from './intake';

/** Type an answer instead of saying it. The tick works once the answer is complete. */
export default function AnswerInput({ step, label, lang, onFocus, onSubmit }) {
  const isPhone = step === 'phone';
  const [value, setValue] = useState('');
  const answer = isPhone ? toMobile(spokenDigits(value)) : value.trim();

  const submit = (e) => {
    e.preventDefault();
    if (answer) onSubmit(isPhone ? { phone: answer, consent: true } : { [step]: answer });
  };

  return (
    <form className="va-type" onSubmit={submit}>
      <input
        type={isPhone ? 'tel' : 'text'}
        inputMode={isPhone ? 'tel' : step === 'students' ? 'numeric' : 'text'}
        autoComplete={isPhone ? 'tel' : step === 'name' ? 'name' : 'off'}
        maxLength={isPhone ? 18 : 200}
        value={value}
        onFocus={onFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder={label}
        aria-label={label}
        lang={lang}
      />
      <button type="submit" disabled={!answer} aria-label="OK"><Check size={20} aria-hidden="true" /></button>
    </form>
  );
}
