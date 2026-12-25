import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, MessageCircle, Mic, Phone, PhoneOff, X } from 'lucide-react';
import useVoiceCall, { isVoiceSupported } from './useVoiceCall';
import AnswerInput from './AnswerInput';
import { ROLES } from './intake';
import { leadMessage } from './lead';
import { LANGUAGES, getLanguage, whatsappLink } from './voiceCopy';
import './VoiceAgent.css';

const LANG_KEY = 'educrop_voice_language';

const WHATSAPP_HREF = whatsappLink('Hello EduCrop, I would like to talk to your team.');

const ERRORS = {
  mic: 'The microphone is blocked. Allow it in your browser settings, then tap the microphone.',
  'no-mic': 'No microphone was found on this device.',
  speech: 'Voice isn’t working in this browser right now. You can reach us on WhatsApp instead.',
};

function savedLanguage() {
  try {
    return getLanguage(window.localStorage.getItem(LANG_KEY)).id;
  } catch {
    return LANGUAGES[0].id;
  }
}

/** Floating "Talk to us" button: speak to the AI voice agent, or reach the team on WhatsApp. */
export default function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [langId, setLangId] = useState(savedLanguage);
  const language = getLanguage(langId);
  const { status, caption, error, lead, leadStatus, step, start, answerByHand, hold, end, tapMic } = useVoiceCall(language);
  const supported = isVoiceSupported();
  const inCall = status !== 'idle';

  const launcherRef = useRef(null);
  const panelRef = useRef(null);

  const close = () => {
    end();
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  const pickLanguage = (id) => {
    setLangId(id);
    try {
      window.localStorage.setItem(LANG_KEY, id);
    } catch { /* private mode: just don't remember it */ }
  };

  const canTapMic = status === 'speaking' || status === 'paused';

  return (
    <div className="va-root">
      {open && (
        <section
          ref={panelRef}
          className="va-panel"
          role="dialog"
          aria-label="Talk to EduCrop"
          tabIndex={-1}
          onKeyDown={(e) => e.key === 'Escape' && close()}
        >
          <header className="va-head">
            <div>
              <h2>Talk to EduCrop</h2>
              <p>AI voice assistant</p>
            </div>
            <button type="button" className="va-close" onClick={close} aria-label="Close">
              <X size={18} />
            </button>
          </header>

          {leadStatus === 'sent' && (
            <p className="va-lead" role="status">
              <CheckCircle size={18} aria-hidden="true" /> Your details were sent to our team.
            </p>
          )}
          {leadStatus === 'failed' && (
            <div className="va-lead va-lead--failed" role="alert">
              <span>We couldn’t send your details.</span>
              <a href={whatsappLink(leadMessage(lead))} target="_blank" rel="noopener noreferrer">Send them on WhatsApp</a>
            </div>
          )}

          {!inCall && (
            <div className="va-home">
              {supported ? (
                <>
                  <div className="va-langs" role="group" aria-label="Language">
                    {LANGUAGES.map((l) => (
                      <button key={l.id} type="button" lang={l.id} aria-pressed={l.id === langId} onClick={() => pickLanguage(l.id)}>
                        {l.label}
                      </button>
                    ))}
                  </div>
                  <button type="button" className="va-primary va-start" onClick={start}>
                    <Mic size={20} aria-hidden="true" /> Start talking
                  </button>
                </>
              ) : (
                <p className="va-note">
                  Talking here needs Chrome, Edge or Safari. You can still reach us on WhatsApp.
                </p>
              )}
              <a className="va-secondary va-whatsapp" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} aria-hidden="true" /> Call or chat on WhatsApp
              </a>
            </div>
          )}

          {inCall && (
            <div className="va-call">
              <button
                type="button"
                className={`va-orb va-orb--${status}`}
                onClick={tapMic}
                disabled={!canTapMic}
                aria-label={status === 'speaking' ? language.interrupt : language.status[status]}
              >
                <span className="va-bars" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                <Mic size={34} aria-hidden="true" />
              </button>
              <p className="va-status" role="status" lang={language.id}>{language.status[status]}</p>
              <p className={`va-caption va-caption--${caption.who}`} lang={language.id}>{caption.text}</p>
              {step === 'role' && (
                <div className="va-langs va-roles" role="group" lang={language.id}>
                  {ROLES.map((role) => (
                    <button key={role} type="button" onClick={() => answerByHand({ role })}>{language.roles[role]}</button>
                  ))}
                </div>
              )}
              {step && step !== 'role' && (
                <AnswerInput key={step} step={step} label={language.typeAnswer} lang={language.id} onFocus={hold} onSubmit={answerByHand} />
              )}
              {status === 'speaking' && !step && <p className="va-hint" lang={language.id}>{language.interrupt}</p>}
              {error && <p className="va-form-error" role="alert">{ERRORS[error]}</p>}
              <div className="va-call-actions">
                <a className="va-secondary va-whatsapp" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" onClick={end}>
                  <MessageCircle size={16} aria-hidden="true" /> WhatsApp
                </a>
                <button type="button" className="va-end" onClick={end}>
                  <PhoneOff size={16} aria-hidden="true" /> <span lang={language.id}>{language.end}</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        className={`va-launcher${open ? ' is-open' : ''}`}
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-label={open ? 'Close voice assistant' : 'Talk to us'}
      >
        {open ? <X size={22} aria-hidden="true" /> : <><Phone size={20} aria-hidden="true" /><span>Talk to us</span></>}
      </button>
    </div>
  );
}
