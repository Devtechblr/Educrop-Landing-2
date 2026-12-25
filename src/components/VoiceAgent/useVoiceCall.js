import { useCallback, useEffect, useRef, useState } from 'react';
import { sendChatMessage, fetchChatTTS } from '../../services/chatApi';
import { canSendLead, mergeLead, sendLead } from './lead';
import { splitForSpeech, toPlainSpeech } from './speechText';

const getRecognition = () =>
  typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const isVoiceSupported = () => Boolean(getRecognition());

const MAX_MESSAGE = 480; // the server accepts 500 characters

/**
 * Hands-free conversation: greet → listen → answer aloud → listen again.
 * If the visitor stays silent, the agent speaks up with the next `nudges` line.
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
  const [lead, setLead] = useState({});

  const callRef = useRef(0);
  const audioRef = useRef(null);
  const recognitionRef = useRef(null);
  const stopPlaybackRef = useRef(null);
  const silentTurnsRef = useRef(0);
  const hasSpokenRef = useRef(false);
  const agentLineRef = useRef(null); // scripted line the visitor is replying to
  const listenRef = useRef(null);
  const leadRef = useRef({});
  const sentLeadRef = useRef(''); // the details as last sent, so nothing is emailed twice

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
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
    const done = (fn, value) => {
      audio.onended = null;
      audio.onerror = null;
      stopPlaybackRef.current = null;
      fn(value);
    };
    audio.onended = () => done(resolve);
    audio.onerror = () => done(reject, new Error('audio'));
    stopPlaybackRef.current = () => {
      audio.pause();
      done(resolve);
    };
    audio.src = url;
    audio.play().catch((err) => {
      if (stopPlaybackRef.current) done(reject, err);
    });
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

  /** Email the details once the visitor has agreed, if they changed since last time. */
  const submitLead = useCallback(async () => {
    const details = leadRef.current;
    const key = JSON.stringify(details);
    if (!canSendLead(details) || sentLeadRef.current === key) return;
    const isUpdate = Boolean(sentLeadRef.current);
    sentLeadRef.current = key;
    const sent = await sendLead(details, language.id, isUpdate);
    setLead(details);
    setLeadStatus(sent ? 'sent' : 'failed');
  }, [language]);

  const answer = useCallback(async (question, call) => {
    setStatus('thinking');
    setCaption({ who: 'you', text: question });
    const agentLine = agentLineRef.current;
    agentLineRef.current = null;
    const result = await sendChatMessage({
      message: question.slice(0, MAX_MESSAGE),
      inputMode: 'voice',
      language: language.id,
      agentLine,
    });
    if (result.success) leadRef.current = mergeLead(leadRef.current, result.data.lead);
    // First send as soon as they agree; later changes go out when the call ends
    if (!sentLeadRef.current) submitLead();
    if (callRef.current !== call) return;
    const text = result.success ? toPlainSpeech(result.data.answer) : language.trouble;
    setCaption({ who: 'agent', text });
    await speak(text, call);
    if (callRef.current === call) listenRef.current?.(call);
  }, [language, speak, submitLead]);

  /** The visitor said nothing: speak up, then listen again (or wait, after the last line). */
  const nudge = useCallback(async (call) => {
    // Once they are talking, don't repeat the opening questions
    const lines = hasSpokenRef.current ? [{ text: language.stillThere }] : language.nudges;
    const line = lines[silentTurnsRef.current];
    silentTurnsRef.current += 1;
    if (line?.id) agentLineRef.current = line.id;
    const text = line ? line.text : language.waiting;
    setStatus('thinking');
    setCaption({ who: 'agent', text });
    await speak(text, call);
    if (callRef.current !== call) return;
    if (line) listenRef.current?.(call);
    else setStatus('paused');
  }, [language, speak]);

  const listen = useCallback((call) => {
    stopListening();
    const Recognition = getRecognition();
    const rec = new Recognition();
    rec.lang = language.speech;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    let heard = '';
    let blocked = '';
    rec.onresult = (e) => {
      heard = Array.from(e.results).map((r) => r[0].transcript).join(' ').trim();
      if (heard) setCaption({ who: 'you', text: heard });
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') blocked = 'mic';
      else if (e.error === 'audio-capture') blocked = 'no-mic';
      else if (e.error === 'network' || e.error === 'language-not-supported') blocked = 'speech';
    };
    rec.onend = () => {
      recognitionRef.current = null;
      if (callRef.current !== call) return;
      if (heard) {
        silentTurnsRef.current = 0;
        hasSpokenRef.current = true;
        answer(heard, call);
        return;
      }
      if (blocked) {
        setError(blocked);
        setStatus('paused');
        return;
      }
      nudge(call);
    };

    recognitionRef.current = rec;
    setError('');
    setStatus('listening');
    try {
      rec.start();
    } catch {
      recognitionRef.current = null;
      setStatus('paused');
    }
  }, [answer, language, nudge, stopListening]);

  useEffect(() => {
    listenRef.current = listen;
  }, [listen]);

  /** Must run inside a tap: phones only allow audio that starts from one. */
  const start = useCallback(async () => {
    if (!audioRef.current) audioRef.current = new Audio();
    callRef.current += 1;
    const call = callRef.current;
    silentTurnsRef.current = 0;
    hasSpokenRef.current = false;
    agentLineRef.current = 'greeting';
    setError('');
    setStatus('connecting');
    setCaption({ who: 'agent', text: language.greeting });
    try {
      const playing = playUrl(`/assets/voice/greeting-${language.id}.wav`);
      setStatus('speaking');
      await playing;
    } catch {
      if (callRef.current === call) await speakOnDevice(language.greeting);
    }
    if (callRef.current === call) listenRef.current?.(call);
  }, [language, playUrl, speakOnDevice]);

  const end = useCallback(() => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
    setStatus('idle');
    setError('');
    submitLead();
  }, [stopListening, stopPlayback, submitLead]);

  /** Microphone button: interrupt the agent, or start listening again. */
  const tapMic = useCallback(() => {
    if (status !== 'speaking' && status !== 'paused') return;
    callRef.current += 1;
    silentTurnsRef.current = 0;
    stopPlayback();
    listenRef.current?.(callRef.current);
  }, [status, stopPlayback]);

  // Hang up if the widget goes away
  useEffect(() => () => {
    callRef.current += 1;
    stopListening();
    stopPlayback();
  }, [stopListening, stopPlayback]);

  return { status, caption, error, lead, leadStatus, start, end, tapMic };
}
