import { useCallback, useEffect, useRef, useState } from 'react';
import { sendChatMessage, fetchChatTTS, wakeServer } from '../../services/chatApi';
import {
  cleanName, cleanSchool, commonAnswer, isEcho, isPlainRefusal, isQuestion, isRefusal, isUnlikelyCount, joinTranscripts,
  nextStep, parseRole, pickStudents, spokenDigits, studentCount, toAsciiDigits, toMobile,
} from './intake';
import { canSendLead, mergeLead, sendLead } from './lead';
import { splitForSpeech, toPlainSpeech } from './speechText';

const getRecognition = () =>
  typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const isVoiceSupported = () => Boolean(getRecognition());

const MAX_MESSAGE = 480; // the server accepts 500 characters
const ANSWER_TIMEOUT = 15000;
const INTERRUPTION_TIMEOUT = 9000; // a question asked in the middle of ours
const SILENCE_MS = 9000; // nothing said at all
const MIC_START_MS = 4000; // the recogniser should be listening by now
const MIC_STOP_MS = 1500; // and should have finished this long after being told to stop
const MAX_RESTARTS = 2;
const AUDIO_START_MS = 5000; // a clip that hasn't started by now won't

// How long a pause means "finished". Numbers and wishes are spoken with gaps.
const PAUSE_MS = { name: 1200, phone: 2200, school: 1600, chat: 1400, default: 1000 };

const lineUrl = (languageId, lineId) => `/assets/voice/${languageId}/${lineId}.mp3`;

/**
 * Hands-free conversation. First the opening questions (intake.js), one at a time, then
 * open talk with the AI. The details are emailed to the team after the last question.
 *
 * status: idle | connecting | listening | thinking | speaking | paused
 * Every async step checks `callRef`, so anything still in flight after the
 * visitor hangs up or interrupts is dropped.
 */
export default function useVoiceCall(language) {
  const [status, setStatus] = useState('idle');
  const [caption, setCaption] = useState({ who: 'agent', text: '' });
  const [error, setError] = useState('');
  const [leadStatus, setLeadStatus] = useState(''); // '' | sent | failed
  const [step, setStep] = useState(null);

  const callRef = useRef(0);
  const audioRef = useRef(null);
  const recognitionRef = useRef(null);
  const stopPlaybackRef = useRef(null);
  const silentTurnsRef = useRef(0);
  const stepRef = useRef(null); // opening question being asked; null in open talk
  const partialPhoneRef = useRef('');
  const triesRef = useRef(0);
  const clipsRef = useRef({}); // recorded lines, downloaded ahead: { [url]: blob URL }
  const listenRef = useRef(null);
  const micRef = useRef(null); // promise: true once the visitor has allowed the microphone
  const restartsRef = useRef(0);
  const leadRef = useRef({});
  const sentLeadRef = useRef(''); // the details as last sent, so nothing is emailed twice

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onaudiostart = null;
      rec.onspeechstart = null;
      rec.onresult = null;
      rec.onend = null;
      rec.onerror = null;
      try { rec.abort(); } catch { /* already stopped */ }
    }
  }, []);

  const stopPlayback = useCallback(() => {
    stopPlaybackRef.current?.();
    stopPlaybackRef.current = null;
  }, []);

  /** Play one URL to the end. Rejects if it can't play. */
  const playUrl = useCallback((url) => new Promise((resolve, reject) => {
    const audio = audioRef.current;
    let finished = false;
    let loading = null;
    // The same player is reused, so a late error from an interrupted clip must not
    // touch the handlers of the clip that replaced it: each clip finishes only once.
    const done = (fn, value) => {
      if (finished) return;
      finished = true;
      clearTimeout(loading);
      audio.onplaying = null;
      audio.onended = null;
      audio.onerror = null;
      stopPlaybackRef.current = null;
      fn(value);
    };
    audio.onplaying = () => clearTimeout(loading);
    audio.onended = () => done(resolve);
    audio.onerror = () => done(reject, new Error('audio'));
    stopPlaybackRef.current = () => {
      audio.pause();
      done(resolve);
    };
    // On a bad connection, carry on without the recording rather than going silent
    loading = setTimeout(() => {
      audio.pause();
      done(reject, new Error('slow audio'));
    }, AUDIO_START_MS);
    audio.src = url;
    audio.play().catch((err) => done(reject, err));
  }), []);

  /** Speak with the device's own voice when the server voice is unavailable. */
  const speakOnDevice = useCallback((text) => new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const voices = synth?.getVoices?.() || [];
    const voice = voices.find((v) => v.lang?.replace('_', '-').startsWith(language.id));
    if (!synth || !voice) {
      // Nothing can say it aloud: leave the caption up long enough to read
      const timer = setTimeout(resolve, Math.min(9000, 1500 + text.length * 55));
      stopPlaybackRef.current = () => { clearTimeout(timer); resolve(); };
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language.speech;
    utterance.voice = voice;
    utterance.onend = resolve;
    utterance.onerror = resolve;
    stopPlaybackRef.current = () => { synth.cancel(); resolve(); };
    synth.speak(utterance);
  }), [language]);

  const speak = useCallback(async (text, call) => {
    const parts = splitForSpeech(text);
    // Ask for every part at once; the first plays while the rest is prepared
    const clips = parts.map((part) => fetchChatTTS(part).catch(() => null));
    for (let i = 0; i < parts.length; i += 1) {
      const url = await clips[i];
      if (callRef.current !== call) break;
      setStatus('speaking');
      try {
        if (!url) throw new Error('no audio');
        await playUrl(url);
      } catch {
        if (callRef.current === call) await speakOnDevice(parts[i]);
      }
      if (callRef.current !== call) break;
    }
    clips.forEach((clip) => clip.then((url) => url && URL.revokeObjectURL(url)));
  }, [playUrl, speakOnDevice]);

  /** Say one of the recorded lines. */
  const say = useCallback(async (lineId, call) => {
    const url = lineUrl(language.id, lineId);
    setCaption({ who: 'agent', text: language.lines[lineId] });
    setStatus('speaking');
    try {
      await playUrl(clipsRef.current[url] || url);
    } catch {
      if (callRef.current === call) await speakOnDevice(language.lines[lineId]);
    }
  }, [language, playUrl, speakOnDevice]);

  /** Email the details once the visitor has agreed, if they changed since last time. */
  const submitLead = useCallback(async () => {
    const details = leadRef.current;
    const key = JSON.stringify(details);
    if (!canSendLead(details) || sentLeadRef.current === key) return;
    const isUpdate = Boolean(sentLeadRef.current);
    sentLeadRef.current = key;
    const sent = await sendLead(details, language.id, isUpdate);
    if (!sent && sentLeadRef.current === key) sentLeadRef.current = ''; // try again when they hang up
    setLeadStatus(sent ? 'sent' : 'failed');
  }, [language]);

  /** Answer the visitor's own question: recorded if it is a common one, otherwise by the AI. */
  const askAI = useCallback(async (question, call) => {
    const known = commonAnswer(question, leadRef.current.students);
    if (known) {
      await say(known, call);
      return;
    }
    setStatus('thinking');
    setCaption({ who: 'you', text: question });
    const { name, role, school, students, needs, phone } = leadRef.current;
    const result = await sendChatMessage({
      message: question.slice(0, MAX_MESSAGE),
      inputMode: 'voice',
      language: language.id,
      caller: { name, role, school, students, needs, has_phone: Boolean(phone), asking: Boolean(stepRef.current) },
      timeoutMs: stepRef.current ? INTERRUPTION_TIMEOUT : ANSWER_TIMEOUT,
    });
    if (callRef.current !== call) return;
    if (!result.success) {
      await say('trouble', call);
      return;
    }
    // While our questions are running, their own answers are the ones to trust
    if (!stepRef.current) leadRef.current = mergeLead(leadRef.current, result.data.lead);
    const text = toPlainSpeech(result.data.answer);
    setCaption({ who: 'agent', text });
    await speak(text, call);
  }, [language, say, speak]);

  /** Move to an opening question, or into open talk when `next` is null. */
  const goTo = useCallback(async (next, call) => {
    stepRef.current = next;
    setStep(next);
    triesRef.current = 0;
    silentTurnsRef.current = 0;
    if (!next) submitLead();
    await say(next || (leadRef.current.phone ? 'thanks' : 'thanksNoPhone'), call);
    if (callRef.current === call) listenRef.current?.(call);
  }, [say, submitLead]);

  /** Save the answer to the current question and ask the next one. */
  const save = useCallback((details, call) => {
    leadRef.current = { ...leadRef.current, ...details };
    return goTo(nextStep(stepRef.current, leadRef.current.role), call);
  }, [goTo]);

  /** Say a line again and keep listening for the same question. */
  const retry = useCallback(async (lineId, call) => {
    await say(lineId, call);
    if (callRef.current === call) listenRef.current?.(call);
  }, [say]);

  const hearAnswer = useCallback(async (heard, call) => {
    const current = stepRef.current;
    if (!current) {
      await askAI(heard, call);
      if (callRef.current === call) listenRef.current?.(call);
      return;
    }

    triesRef.current += 1;
    const lastTry = triesRef.current >= 3;
    // Only the first reply can be a question of theirs, so nobody gets stuck on a step
    const asksUs = triesRef.current === 1 && isQuestion(heard);

    if (current !== 'role' && !lastTry && isEcho(heard, language.lines[current])) {
      listenRef.current?.(call);
      return;
    }

    if (current === 'phone') {
      const digits = spokenDigits(heard);
      // People often say five digits, pause, then the other five
      const phone = toMobile(digits) || toMobile(partialPhoneRef.current + digits);
      if (phone) {
        save({ phone, consent: true }, call);
        return;
      }
      if (digits || !asksUs) {
        partialPhoneRef.current = digits.length < 10 ? digits : '';
        if (isRefusal(heard) || lastTry) save({}, call);
        else retry('phoneAgain', call);
        return;
      }
    } else if (current === 'role') {
      const role = parseRole(heard);
      if (role || lastTry) {
        save({ role: role || '' }, call);
        return;
      }
      if (!asksUs) {
        retry('role', call);
        return;
      }
    } else if (!asksUs) {
      let text = toAsciiDigits(heard);
      if (current === 'name') text = cleanName(text);
      if (current === 'school') {
        text = cleanSchool(text);
        // "The name of my college is…" and a pause: let them finish
        if (!text && !lastTry) {
          listenRef.current?.(call);
          return;
        }
      }
      if (current === 'students' && triesRef.current === 1 && isUnlikelyCount(studentCount(text))) {
        retry('students', call);
        return;
      }
      save({ [current]: isPlainRefusal(heard) ? '' : text }, call);
      return;
    }

    // They asked something of their own: answer it, then return to our question
    await askAI(heard, call);
    if (callRef.current === call) retry(current, call);
  }, [askAI, language, retry, save]);

  /** The visitor said nothing: ask once more, then wait for the microphone button. */
  const nudge = useCallback(async (call) => {
    silentTurnsRef.current += 1;
    const again = silentTurnsRef.current === 1;
    await say(again ? stepRef.current || 'stillThere' : 'waiting', call);
    if (callRef.current !== call) return;
    if (again) listenRef.current?.(call);
    else {
      setError('silent');
      setStatus('paused');
    }
  }, [say]);

  const listen = useCallback(async (call) => {
    stopListening();
    setError('');
    setStatus('connecting');
    const allowed = await micRef.current;
    if (callRef.current !== call) return;
    if (allowed !== true) {
      setError(allowed);
      setStatus('paused');
      return;
    }

    const Recognition = getRecognition();
    const rec = new Recognition();
    rec.lang = language.speech;
    rec.interimResults = true;
    rec.continuous = true; // we decide when they have finished, so short answers aren't cut off
    const isCount = stepRef.current === 'students';
    rec.maxAlternatives = isCount ? 5 : 1;

    let heard = '';
    let problem = '';
    let finished = false;
    let timer = null;

    // Runs exactly once, whether the browser ends properly, fails, or just hangs
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (recognitionRef.current === rec) stopListening();
      if (callRef.current !== call) return;
      if (heard) {
        silentTurnsRef.current = 0;
        restartsRef.current = 0;
        hearAnswer(heard, call);
      } else if (problem === 'restart' && restartsRef.current < MAX_RESTARTS) {
        restartsRef.current += 1;
        setTimeout(() => callRef.current === call && listenRef.current?.(call), 250);
      } else if (problem) {
        restartsRef.current = 0;
        setError(problem === 'restart' ? 'speech' : problem);
        setStatus('paused');
      } else {
        nudge(call);
      }
    };
    const after = (ms, run) => {
      clearTimeout(timer);
      timer = setTimeout(run, ms);
    };
    const stopAfter = (ms) => after(ms, () => {
      try { rec.stop(); } catch { /* already stopped */ }
      after(MIC_STOP_MS, finish);
    });
    const giveUp = () => {
      problem = 'restart';
      finish();
    };

    const pauseMs = PAUSE_MS[stepRef.current || 'chat'] || PAUSE_MS.default;
    rec.onresult = (e) => {
      const text = joinTranscripts(Array.from(e.results, (r) => (
        isCount ? pickStudents(Array.from(r, (guess) => guess.transcript)) : r[0].transcript
      )));
      if (!text || finished) return; // some browsers finish with an empty result: keep what we have
      const changed = text !== heard;
      heard = text;
      if (!changed) return; // the same words confirmed: don't start the wait again
      setCaption({ who: 'you', text: heard });
      // Don't wait for the browser to decide they have finished: it can take seconds
      const hasNumber = stepRef.current === 'phone'
        && toMobile(partialPhoneRef.current + spokenDigits(heard));
      stopAfter(hasNumber ? 600 : pauseMs);
    };
    // Say "listening" only once the microphone is really on, or the first word is lost
    rec.onaudiostart = () => {
      if (callRef.current === call) setStatus('listening');
      stopAfter(SILENCE_MS);
    };
    // They are speaking, but the words haven't arrived yet: give it longer
    rec.onspeechstart = () => {
      if (!heard) stopAfter(SILENCE_MS);
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') problem = 'mic';
      else if (e.error === 'audio-capture') problem = 'no-mic';
      else if (e.error === 'language-not-supported') problem = 'speech';
      else if (e.error !== 'no-speech') problem = 'restart';
    };
    rec.onend = finish;

    recognitionRef.current = rec;
    after(MIC_START_MS, giveUp);
    try {
      rec.start();
    } catch {
      giveUp();
    }
  }, [hearAnswer, language, nudge, stopListening]);

  useEffect(() => {
    listenRef.current = listen;
  }, [listen]);

  /** Download this language's lines, so each question can play the moment it is needed. */
  const preload = useCallback(() => {
    wakeServer();
    Object.keys(language.lines).forEach(async (lineId) => {
      const url = lineUrl(language.id, lineId);
      if (clipsRef.current[url]) return;
      try {
        const res = await fetch(url);
        if (res.ok) clipsRef.current[url] = URL.createObjectURL(await res.blob());
      } catch { /* it will be loaded when needed */ }
    });
  }, [language]);

  /** Ask for the microphone once, up front, so the prompt never swallows an answer. */
  const askForMic = useCallback(() => {
    if (!navigator.mediaDevices?.getUserMedia) {
      micRef.current = Promise.resolve(true); // the recogniser will ask by itself
      return;
    }
    micRef.current = navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      stream.getTracks().forEach((track) => track.stop()); // the recogniser opens its own
      return true;
    }).catch((err) => (err.name === 'NotFoundError' || err.name === 'NotReadableError' ? 'no-mic' : 'mic'));
  }, []);

  /** Must run inside a tap: phones only allow audio that starts from one. */
  const start = useCallback(() => {
    if (!audioRef.current) audioRef.current = new Audio();
    callRef.current += 1;
    leadRef.current = {};
    sentLeadRef.current = '';
    partialPhoneRef.current = '';
    setLeadStatus('');
    setError('');
    restartsRef.current = 0;
    askForMic();
    preload();
    goTo('role', callRef.current);
  }, [askForMic, goTo, preload]);

  /** Stop talking and listening while the visitor types. The microphone button resumes. */
  const hold = useCallback(() => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
    setStatus('paused');
  }, [stopListening, stopPlayback]);

  /** Answer the current question by tapping or typing instead of speaking. */
  const answerByHand = useCallback((details) => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
    setError('');
    save(details, callRef.current);
  }, [save, stopListening, stopPlayback]);

  const end = useCallback(() => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
    setStatus('idle');
    setStep(null);
    setError('');
    submitLead();
  }, [stopListening, stopPlayback, submitLead]);

  /** Microphone button: interrupt the agent, or start listening again. */
  const tapMic = useCallback(() => {
    if (status !== 'speaking' && status !== 'paused') return;
    callRef.current += 1;
    silentTurnsRef.current = 0;
    restartsRef.current = 0;
    if (error) askForMic(); // they may have just allowed or plugged in the microphone
    stopPlayback();
    if (status === 'paused' && stepRef.current) setCaption({ who: 'agent', text: language.lines[stepRef.current] });
    listenRef.current?.(callRef.current);
  }, [askForMic, error, language, status, stopPlayback]);

  // Don't lose the details of someone who closes the page before the last question
  useEffect(() => {
    window.addEventListener('pagehide', submitLead);
    return () => window.removeEventListener('pagehide', submitLead);
  }, [submitLead]);

  // Hang up if the widget goes away
  useEffect(() => () => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
  }, [stopListening, stopPlayback]);

  return { status, caption, error, leadStatus, step, start, answerByHand, hold, end, tapMic };
}
