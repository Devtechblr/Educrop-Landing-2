import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  Play, Shuffle, Building2, GraduationCap, Users, X, ChevronLeft, ChevronRight, ExternalLink,
  Clock, MonitorPlay, PlayCircle, Search, Check, RotateCcw, Sparkles, MessageCircle, BookOpen,
} from 'lucide-react';
import LandingFooter from '../components/LandingFooter';
import { TRACKS, DEFAULT_TRACK, YOUTUBE_CHANNEL_URL, COVER_FOOTER, APP_VERSION } from '../data/tutorials';
import educropEmblem from '../assets/images/educrop-emblem.png';
import './Tutorials.css';

const ICONS = { Building: Building2, GraduationCap, Users };
const WHATSAPP_NUMBER = '917337840612';
const STORAGE_KEY = 'educrop-academy-watched';

const embedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
const watchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
const lessonKey = (track, v) => `${track.id}:${v.youtubeId || v.title}`;

const ALL_LESSONS = TRACKS.reduce((n, t) => n + t.videos.length, 0);
const ALL_PUBLISHED = TRACKS.reduce((n, t) => n + t.videos.filter((v) => v.youtubeId).length, 0);

/* Watched lessons, remembered in this browser */
const useWatched = () => {
  const [watched, setWatched] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
    } catch {
      return new Set();
    }
  });
  const save = useCallback((next) => {
    setWatched(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* storage unavailable */ }
  }, []);
  const mark = useCallback((key) => {
    setWatched((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev).add(key);
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...next])); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);
  const toggle = (key) => {
    const next = new Set(watched);
    if (next.has(key)) next.delete(key); else next.add(key);
    save(next);
  };
  const reset = (track) => save(new Set([...watched].filter((k) => !k.startsWith(`${track.id}:`))));
  return { watched, mark, toggle, reset };
};

/*
 * Thumbnail: one branded 16:9 cover for every lesson (logo, blue title box,
 * "Powered by…" line and version pill). Drawn in CSS so it is sharp at any
 * size; all sizes scale from the thumbnail's width (container units).
 */
const Thumb = ({ video, track, large = false }) => {
  const Icon = ICONS[track.icon] || PlayCircle;
  return (
    <span className={`ta-thumb ${large ? 'ta-thumb--lg' : ''}`}>
      <span className="ta-art" aria-hidden="true">
        <span className="ta-art-swoosh ta-art-swoosh--top" />
        <span className="ta-art-swoosh ta-art-swoosh--bottom" />
        <span className="ta-art-dots ta-art-dots--tl" />
        <span className="ta-art-dots ta-art-dots--br" />

        <span className="ta-art-logo">
          <img src={educropEmblem} alt="" />
          <span className="ta-art-word"><b>edu</b>crop</span>
        </span>

        <span className="ta-art-box">
          <span className="ta-art-rule">
            <i />
            <Icon className="ta-art-icon" />
            <i />
          </span>
          <span className="ta-art-title">{video.cover || video.title}</span>
        </span>

        <span className="ta-art-footer">
          <i />{COVER_FOOTER}<i />
        </span>
        <span className="ta-art-version">{APP_VERSION}</span>
      </span>
      <span className="ta-thumb-play" aria-hidden="true"><Play size={large ? 22 : 13} fill="currentColor" /></span>
      {video.duration && <span className="ta-duration">{video.duration}</span>}
    </span>
  );
};

/* Progress ring */
const Ring = ({ done, total }) => {
  const pct = total ? done / total : 0;
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <span className="ta-ring" role="img" aria-label={`${done} of ${total} lessons watched`}>
      <svg viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">
        <circle cx="36" cy="36" r={r} className="ta-ring-track" />
        <circle cx="36" cy="36" r={r} className="ta-ring-fill" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} />
      </svg>
      <span className="ta-ring-text"><b>{Math.round(pct * 100)}%</b></span>
    </span>
  );
};

/* Video player / coming-soon dialog */
const Player = ({ track, index, onClose, onStep, watched, onToggle }) => {
  const video = track.videos[index];
  const key = lessonKey(track, video);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  return createPortal(
    <div className="ta-modal" onClick={onClose} role="presentation">
      <div className="ta-modal-card" role="dialog" aria-modal="true" aria-label={video.title} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ta-modal-close" onClick={onClose} aria-label="Close video">
          <X size={18} />
        </button>

        <div className="ta-stage">
          {video.youtubeId ? (
            <iframe
              key={video.youtubeId}
              src={embedUrl(video.youtubeId)}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="ta-soon">
              <span className="ta-soon-icon"><Clock size={30} /></span>
              <h3>This lesson is coming soon</h3>
              <p>We’re recording it now. Follow EduCrop on YouTube to be notified the day it goes live.</p>
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="ta-btn ta-btn--light">
                <MonitorPlay size={18} /> EduCrop on YouTube
              </a>
            </div>
          )}
        </div>

        <div className="ta-modal-info">
          <div className="ta-modal-text">
            <span className="ta-modal-meta">{track.title} · Lesson {index + 1} of {track.videos.length}</span>
            <h3>{video.title}</h3>
          </div>
          <div className="ta-modal-actions">
            {video.youtubeId && (
              <button type="button" className={`ta-done ${watched.has(key) ? 'is-done' : ''}`} onClick={() => onToggle(key)}>
                <Check size={15} /> {watched.has(key) ? 'Watched' : 'Mark watched'}
              </button>
            )}
            <button type="button" className="ta-icon-btn" onClick={() => onStep(-1)} disabled={index === 0} aria-label="Previous lesson">
              <ChevronLeft size={20} />
            </button>
            <button type="button" className="ta-icon-btn" onClick={() => onStep(1)} disabled={index === track.videos.length - 1} aria-label="Next lesson">
              <ChevronRight size={20} />
            </button>
            {video.youtubeId && (
              <a href={watchUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" className="ta-icon-btn" aria-label="Open on YouTube">
                <ExternalLink size={17} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

const Tutorials = () => {
  const [params, setParams] = useSearchParams();
  const trackId = TRACKS.some((t) => t.id === params.get('track')) ? params.get('track') : DEFAULT_TRACK;
  const track = TRACKS.find((t) => t.id === trackId);
  const [playing, setPlaying] = useState(null); // { trackId, index }
  const [query, setQuery] = useState('');
  const { watched, mark, toggle, reset } = useWatched();

  useEffect(() => {
    document.title = 'Tutorials · EduCrop Academy';
  }, []);

  const stats = (t) => {
    const published = t.videos.filter((v) => v.youtubeId);
    const done = published.filter((v) => watched.has(lessonKey(t, v))).length;
    return { published: published.length, done };
  };
  const { published, done } = stats(track);
  const nextIndex = track.videos.findIndex((v) => v.youtubeId && !watched.has(lessonKey(track, v)));
  const firstPublished = track.videos.findIndex((v) => v.youtubeId);
  const continueIndex = nextIndex >= 0 ? nextIndex : Math.max(firstPublished, 0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return TRACKS.flatMap((t) =>
      t.videos
        .map((v, i) => ({ t, v, i }))
        .filter(({ v }) => `${v.title} ${v.topic}`.toLowerCase().includes(q)),
    );
  }, [query]);

  const chooseTrack = (id) => {
    setPlaying(null);
    setQuery('');
    setParams(id === DEFAULT_TRACK ? {} : { track: id }, { replace: true });
  };

  const open = (t, i) => {
    if (t.id !== trackId) setParams(t.id === DEFAULT_TRACK ? {} : { track: t.id }, { replace: true });
    const v = t.videos[i];
    if (v.youtubeId) mark(lessonKey(t, v));
    setPlaying({ trackId: t.id, index: i });
  };

  const shuffle = () => {
    const pool = track.videos.map((v, i) => (v.youtubeId ? i : -1)).filter((i) => i >= 0);
    const list = pool.length ? pool : track.videos.map((_, i) => i);
    open(track, list[Math.floor(Math.random() * list.length)]);
  };

  const playingTrack = playing && TRACKS.find((t) => t.id === playing.trackId);
  const step = (dir) => {
    setPlaying((p) => {
      if (!p) return p;
      const t = TRACKS.find((x) => x.id === p.trackId);
      const i = Math.min(Math.max(p.index + dir, 0), t.videos.length - 1);
      const v = t.videos[i];
      if (v.youtubeId) mark(lessonKey(t, v));
      return { ...p, index: i };
    });
  };

  const closePlayer = () => setPlaying(null);
  const requestText = encodeURIComponent('Hi EduCrop, could you make a tutorial on: ');
  const TrackIcon = ICONS[track.icon] || PlayCircle;

  return (
    <div className="tutorials-page">
      {/* ── Hero ── */}
      <section className="ta-hero">
        <span className="ta-hero-grid" aria-hidden="true" />
        <div className="ta-wrap ta-hero-inner">
          <div className="ta-hero-copy">
            <span className="ta-eyebrow"><Sparkles size={14} /> EduCrop Academy</span>
            <h1>Learn EduCrop <span>in minutes</span></h1>
            <p>Short, step-by-step video lessons for school management, teachers and parents. Pick your path and start where you are.</p>
            <label className="ta-search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                placeholder="Search lessons — e.g. attendance, fees, bus"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search all tutorials"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={16} /></button>
              )}
            </label>
          </div>
          <dl className="ta-hero-stats">
            <div><dt>Learning paths</dt><dd>{TRACKS.length}</dd></div>
            <div><dt>Lessons</dt><dd>{ALL_LESSONS}</dd></div>
            <div><dt>Videos live</dt><dd>{ALL_PUBLISHED}</dd></div>
          </dl>
        </div>
      </section>

      {/* ── Role cards ── */}
      <div className="ta-wrap">
        <div className="ta-roles" role="tablist" aria-label="Choose a learning path">
          {TRACKS.map((t) => {
            const Icon = ICONS[t.icon] || PlayCircle;
            const s = stats(t);
            const on = t.id === trackId && !results;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={on}
                className={`ta-role tone-${t.id} ${on ? 'is-on' : ''}`}
                onClick={() => chooseTrack(t.id)}
              >
                <span className="ta-role-icon"><Icon size={22} /></span>
                <span className="ta-role-text">
                  <b>{t.label}</b>
                  <small>{t.videos.length} lessons · {s.published ? `${s.published} live` : 'coming soon'}</small>
                </span>
                <span className="ta-role-bar" aria-hidden="true">
                  <i style={{ width: `${s.published ? (s.done / s.published) * 100 : 0}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Body ── */}
      <section className="ta-body">
        <div className="ta-wrap">
          {results ? (
            <div className="ta-results">
              <h2>{results.length} {results.length === 1 ? 'lesson' : 'lessons'} for “{query.trim()}”</h2>
              {results.length === 0 ? (
                <p className="ta-empty">No lessons match yet. Try another word, or request this tutorial below.</p>
              ) : (
                <ol className="ta-path ta-path--flat">
                  {results.map(({ t, v, i }) => (
                    <li key={`${t.id}-${i}`}>
                      <button type="button" className="ta-step" onClick={() => open(t, i)}>
                        <Thumb video={v} track={t} index={i} />
                        <span className="ta-step-text">
                          <span className="ta-step-title">{v.title}</span>
                          <span className="ta-step-meta">
                            {t.label} · {v.topic}
                            {!v.youtubeId && <em className="ta-badge">Coming soon</em>}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ) : (
            <div className="ta-grid">
              {/* Path card */}
              <aside className={`ta-card tone-${track.id}`}>
                <button type="button" className="ta-cover" onClick={() => open(track, continueIndex)} aria-label={`Play ${track.title}`}>
                  <Thumb video={track.videos[continueIndex]} track={track} index={continueIndex} large />
                </button>
                <div className="ta-card-head">
                  <span className="ta-card-icon"><TrackIcon size={18} /></span>
                  <h2>{track.title}</h2>
                </div>
                <p className="ta-card-desc">{track.description}</p>

                <div className="ta-progress">
                  <Ring done={done} total={published} />
                  <div>
                    <b>{published ? `${done} of ${published} watched` : 'Recording now'}</b>
                    <small>
                      {published
                        ? `${track.videos.length} lessons${track.updated ? ` · updated ${track.updated}` : ''}`
                        : 'Lessons for this path are coming soon.'}
                    </small>
                  </div>
                </div>

                <div className="ta-card-actions">
                  <button type="button" className="ta-btn ta-btn--light" onClick={() => open(track, continueIndex)}>
                    <Play size={16} fill="currentColor" />
                    {done > 0 && nextIndex >= 0 ? 'Continue' : done > 0 ? 'Watch again' : 'Start path'}
                  </button>
                  <button type="button" className="ta-btn ta-btn--glass" onClick={shuffle}>
                    <Shuffle size={16} /> Shuffle
                  </button>
                </div>
                {done > 0 && (
                  <button type="button" className="ta-reset" onClick={() => reset(track)}>
                    <RotateCcw size={13} /> Reset progress
                  </button>
                )}
              </aside>

              {/* Learning path */}
              <ol className="ta-path" aria-label={`${track.title} lessons`}>
                {track.videos.map((v, i) => {
                  const isDone = Boolean(v.youtubeId) && watched.has(lessonKey(track, v));
                  const isNext = i === nextIndex;
                  return (
                    <li key={`${track.id}-${i}`} className={`${isDone ? 'is-done' : ''} ${isNext ? 'is-next' : ''}`}>
                      <span className="ta-node" aria-hidden="true">{isDone ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
                      <button type="button" className="ta-step" onClick={() => open(track, i)}>
                        <Thumb video={v} track={track} index={i} />
                        <span className="ta-step-text">
                          <span className="ta-step-title">{v.title}</span>
                          <span className="ta-step-meta">
                            {v.topic}
                            {isNext && <em className="ta-badge ta-badge--next">Up next</em>}
                            {isDone && <em className="ta-badge ta-badge--done">Watched</em>}
                            {!v.youtubeId && <em className="ta-badge">Coming soon</em>}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* Help strip */}
          <div className="ta-help">
            <span className="ta-help-icon"><BookOpen size={22} /></span>
            <div className="ta-help-text">
              <b>Can’t find the lesson you need?</b>
              <p>Tell us the topic and we’ll record it for you.</p>
            </div>
            <div className="ta-help-actions">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${requestText}`} target="_blank" rel="noopener noreferrer" className="ta-btn ta-btn--primary">
                <MessageCircle size={16} /> Request a tutorial
              </a>
              <a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="ta-btn ta-btn--ghost">
                <MonitorPlay size={16} /> YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {playing && playingTrack && (
        <Player
          track={playingTrack}
          index={playing.index}
          onClose={closePlayer}
          onStep={step}
          watched={watched}
          onToggle={toggle}
        />
      )}

      <LandingFooter />
    </div>
  );
};

export default Tutorials;
