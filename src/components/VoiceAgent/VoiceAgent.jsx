import React, { useEffect, useRef, useState } from 'react';
import { Mic, Phone, PhoneCall, PhoneOff, X } from 'lucide-react';
import useVoiceCall, { isVoiceSupported } from './useVoiceCall';
import CallbackForm from './CallbackForm';
import { LANGUAGES, PHONE, getLanguage } from './voiceCopy';
import './VoiceAgent.css';

const LANG_KEY = 'educrop_voice_language';

const ERRORS = {
  mic: 'The microphone is blocked. Allow it in your browser settings, then tap the microphone.',
  'no-mic': 'No microphone was found on this device.',
  speech: 'Voice isn’t working in this browser right now. You can call us or ask for a call back.',
};

function savedLanguage() {
  try {
    return getLanguage(window.localStorage.getItem(LANG_KEY)).id;
  } catch {
    return LANGUAGES[0].id;
  }
}

/** Floating "Talk to us" button: speak to the AI voice agent, call, or ask for a call back. */
export default function VoiceAgent() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('home'); // home | callback
  const [langId, setLangId] = useState(savedLanguage);
  const language = getLanguage(langId);
  const { status, caption, error, start, end, tapMic } = useVoiceCall(language);
  const supported = isVoiceSupported();
  const inCall = status !== 'idle';

  const launcherRef = useRef(null);
  const panelRef = useRef(null);

  const close = () => {
    end();
    setOpen(false);
    setView('home');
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

  const askCallback = () => {
    end();
    setView('callback');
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
              <h2>{view === 'callback' ? 'Ask for a call back' : 'Talk to EduCrop'}</h2>
              <p>{view === 'callback' ? 'Leave your number and we’ll phone you.' : 'AI voice assistant'}</p>
            </div>
            <button type="button" className="va-close" onClick={close} aria-label="Close">
              <X size={18} />
            </button>
          </header>

          {view === 'callback' && <CallbackForm language={language} onBack={() => setView('home')} />}

          {view === 'home' && !inCall && (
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
                  Talking here needs Chrome, Edge or Safari. You can still call us or ask for a call back.
                </p>
              )}
              <div className="va-other">
                <a className="va-secondary" href={PHONE.href}>
                  <Phone size={16} aria-hidden="true" /> Call {PHONE.display}
                </a>
                <button type="button" className="va-secondary" onClick={askCallback}>
                  <PhoneCall size={16} aria-hidden="true" /> Ask for a call back
                </button>
              </div>
              {supported && (
                <p className="va-privacy">
                  Your browser turns your speech into text, which our AI answers. EduCrop doesn’t record your voice, but your browser’s maker may process it.
                </p>
              )}
            </div>
          )}

          {view === 'home' && inCall && (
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
              {status === 'speaking' && <p className="va-hint" lang={language.id}>{language.interrupt}</p>}
              {error && <p className="va-form-error" role="alert">{ERRORS[error]}</p>}
              <div className="va-call-actions">
                <button type="button" className="va-secondary" onClick={askCallback}>
                  <PhoneCall size={16} aria-hidden="true" /> Call me back
                </button>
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
