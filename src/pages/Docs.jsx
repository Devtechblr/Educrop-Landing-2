import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Search, Building, Users, Bus, GraduationCap,
  CreditCard, LayoutGrid, ChevronDown, Check, X,
  Play, HelpCircle
} from 'lucide-react';
import LandingFooter from '../components/LandingFooter';
import './Docs.css';

// All official YouTube videos & shorts from @Educropblr with rich search keywords
const YOUTUBE_VIDEOS = [
  {
    id: 'Z2mOs2LEP0E',
    step: 'Master Walkthrough',
    title: "Parent's Portal Complete Walkthrough",
    meta: 'Comprehensive Guide · 5 mins',
    roles: ['all', 'parents', 'organization'],
    keywords: ['parent', 'portal', 'walkthrough', 'dashboard', 'overview', 'complete', 'guide', 'school', 'journey', 'login', 'features', 'super admin', 'admin', 'operator', 'video'],
    thumbnail: 'https://img.youtube.com/vi/Z2mOs2LEP0E/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=Z2mOs2LEP0E'
  },
  {
    id: '9p8koLMgBo4',
    step: 'Step 1/8',
    title: 'How to Register & Log In to Parent App',
    meta: 'Setup & Onboarding · 1 min',
    roles: ['all', 'parents', 'organization'],
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'app', 'quick', 'setup', 'onboarding', 'account', 'password', 'sign in', 'signup', 'auth', 'mobile'],
    thumbnail: 'https://img.youtube.com/vi/9p8koLMgBo4/hqdefault.jpg',
    url: 'https://youtube.com/shorts/9p8koLMgBo4'
  },
  {
    id: 'GzcLxVdJO7A',
    step: 'Step 2/8',
    title: "Child's Entire School Day at a Glance",
    meta: 'Daily Dashboard · 1 min',
    roles: ['all', 'parents', 'organization'],
    keywords: ['child', 'children', 'school', 'day', 'glance', 'dashboard', 'events', 'timetable', 'live', 'today', 'daily', 'overview', 'summary', 'home'],
    thumbnail: 'https://img.youtube.com/vi/GzcLxVdJO7A/hqdefault.jpg',
    url: 'https://youtube.com/shorts/GzcLxVdJO7A'
  },
  {
    id: 'Xutksni1hA0',
    step: 'Step 3/8',
    title: 'Track Attendance, Announcements & Results',
    meta: 'Academics & Roll Call · 1 min',
    roles: ['all', 'parents', 'teachers'],
    keywords: ['attendance', 'roll call', 'announcements', 'announcement', 'results', 'marks', 'grade', 'grades', 'notice', 'circular', 'absent', 'present', 'report card', 'exam', 'teacher', 'academics'],
    thumbnail: 'https://img.youtube.com/vi/Xutksni1hA0/hqdefault.jpg',
    url: 'https://youtube.com/shorts/Xutksni1hA0'
  },
  {
    id: 'y6wJypEXN-I',
    step: 'Step 4/8',
    title: 'Track Assignments & School Fees Easily',
    meta: 'Fee Ledgers & Tasks · 1 min',
    roles: ['all', 'parents', 'accountant', 'teachers'],
    keywords: ['assignments', 'assignment', 'homework', 'fees', 'fee', 'school fees', 'accountant', 'pay', 'payment', 'tuition', 'receipt', 'due', 'dues', 'ledger', 'balance', 'tasks', 'online payment'],
    thumbnail: 'https://img.youtube.com/vi/y6wJypEXN-I/hqdefault.jpg',
    url: 'https://youtube.com/shorts/y6wJypEXN-I'
  },
  {
    id: '6sAe0OJg5so',
    step: 'Step 5/8',
    title: 'Calendar, Student Profile & Sibling Switcher',
    meta: 'Family Profiles · 1 min',
    roles: ['all', 'parents', 'organization'],
    keywords: ['calendar', 'student', 'profile', 'sibling', 'switcher', 'switch', 'family', 'multiple children', 'holidays', 'events', 'academic calendar', 'settings', 'kids'],
    thumbnail: 'https://img.youtube.com/vi/6sAe0OJg5so/hqdefault.jpg',
    url: 'https://youtube.com/shorts/6sAe0OJg5so'
  },
  {
    id: 'VvYuYp55nwc',
    step: 'Step 6/8',
    title: 'Apply for Student Leave in Seconds',
    meta: 'Leave Management · 1 min',
    roles: ['all', 'parents', 'teachers'],
    keywords: ['leave', 'apply', 'student leave', 'sick leave', 'absence', 'permission', 'holiday', 'teacher approval', 'request', 'status', 'apply leave'],
    thumbnail: 'https://img.youtube.com/vi/VvYuYp55nwc/hqdefault.jpg',
    url: 'https://youtube.com/shorts/VvYuYp55nwc'
  },
  {
    id: 'sgKhmSeYf8w',
    step: 'Step 7/8',
    title: 'Message Teachers & Track Query Replies',
    meta: 'Teacher Communication · 1 min',
    roles: ['all', 'parents', 'teachers'],
    keywords: ['message', 'chat', 'messages', 'teachers', 'teacher', 'queries', 'query', 'replies', 'reply', 'communication', 'ask', 'inquiry', 'contact teacher', 'doubt'],
    thumbnail: 'https://img.youtube.com/vi/sgKhmSeYf8w/hqdefault.jpg',
    url: 'https://youtube.com/shorts/sgKhmSeYf8w'
  },
  {
    id: 'AdzIDMSf0fo',
    step: 'Step 8/8',
    title: 'Live School Bus GPS & Digital Gate Pass',
    meta: 'Fleet & Gate Security · 1 min',
    roles: ['all', 'parents', 'transport-manager'],
    keywords: ['bus', 'school bus', 'gps', 'live tracking', 'transport', 'transport manager', 'gate pass', 'visitor', 'security', 'pickup', 'drop', 'driver', 'route', 'stops', 'tms'],
    thumbnail: 'https://img.youtube.com/vi/AdzIDMSf0fo/hqdefault.jpg',
    url: 'https://youtube.com/shorts/AdzIDMSf0fo'
  }
];

const Docs = () => {
  const location = useLocation();
  const searchInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('all');
  const [activeOrgTopic, setActiveOrgTopic] = useState('super-admin');
  const [isOrgDropdownOpen, setIsOrgDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingVideoId, setPlayingVideoId] = useState(null); // Inline active video
  const orgDropdownRef = useRef(null);

  // Close Organization dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (orgDropdownRef.current && !orgDropdownRef.current.contains(e.target)) {
        setIsOrgDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Escape key to stop playing video or clear search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (playingVideoId) {
          setPlayingVideoId(null);
        } else if (searchQuery) {
          setSearchQuery('');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playingVideoId, searchQuery]);

  // Synchronize URL hash with active section
  useEffect(() => {
    const hash = location.hash.replace('#', '');
    if (hash && ['all', 'organization', 'accountant', 'transport-manager', 'teachers', 'parents'].includes(hash)) {
      setActiveTab(hash);
    }
  }, [location.hash]);

  // High-performance instant search matching even single letters (case-insensitive) across title, step, meta, roles, and keywords
  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    // If search query is present, search across all videos immediately
    if (q) {
      return YOUTUBE_VIDEOS.filter((v) => {
        const titleMatch = v.title.toLowerCase().includes(q);
        const stepMatch = v.step.toLowerCase().includes(q);
        const metaMatch = v.meta.toLowerCase().includes(q);
        const roleMatch = v.roles.some((r) => r.toLowerCase().includes(q));
        const keywordMatch = v.keywords.some((k) => k.toLowerCase().includes(q));
        return titleMatch || stepMatch || metaMatch || roleMatch || keywordMatch;
      });
    }

    // When not searching, filter by active tab
    if (activeTab !== 'all') {
      const tabList = YOUTUBE_VIDEOS.filter((v) => v.roles.includes(activeTab));
      return tabList.length > 0 ? tabList : YOUTUBE_VIDEOS.filter((v) => v.id === 'Z2mOs2LEP0E');
    }

    return YOUTUBE_VIDEOS;
  }, [activeTab, searchQuery]);

  return (
    <div className="tut-page">
      {/* ── 1. Hero Section (Porcelain Luminous Mesh + Ambient Grid) ── */}
      <section className="tut-hero">
        <div className="tut-hero-bg" aria-hidden="true">
          <div className="tut-aura-left" />
          <div className="tut-aura-right" />
          <span className="tut-grid-lines" />
        </div>

        <div className="tut-hero-container">
          <h1 className="tut-hero-title">
            <span className="tut-title-lead">Master EduCrop</span>
            <span className="tut-title-accent">
              <span className="tut-grad">step by step.</span>
            </span>
          </h1>

          {/* Minimalist Instant Search Bar (No slash button, instant 1-letter filtering) */}
          <div className="tut-search-bar">
            <Search size={18} className="tut-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tutorials, setup steps, fees, bus tracking, or FAQs..."
              aria-label="Search tutorials and guides"
            />
            {searchQuery && (
              <button
                type="button"
                className="tut-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Minimalist Aesthetic Role Segmented Switcher with All + Dropdown */}
          <div className="tut-role-bar" role="tablist" aria-label="Role filters">
            {/* 1. All Button */}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all' && !searchQuery}
              className={`tut-role-pill ${activeTab === 'all' && !searchQuery ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('all');
                setIsOrgDropdownOpen(false);
                setSearchQuery('');
              }}
            >
              <LayoutGrid size={15} className="tut-role-icon" />
              <span>All</span>
            </button>

            {/* 2. Organization with Sub-topics Dropdown */}
            <div className="tut-role-dropdown-wrapper" ref={orgDropdownRef}>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'organization' && !searchQuery}
                aria-expanded={isOrgDropdownOpen}
                className={`tut-role-pill ${activeTab === 'organization' && !searchQuery ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab('organization');
                  setSearchQuery('');
                  setIsOrgDropdownOpen((prev) => !prev);
                }}
              >
                <Building size={16} className="tut-role-icon" />
                <span>Organization</span>
                <ChevronDown size={14} className={`tut-chevron ${isOrgDropdownOpen ? 'open' : ''}`} />
              </button>

              {isOrgDropdownOpen && (
                <div className="tut-subtopic-dropdown" role="menu">
                  {[
                    { id: 'super-admin', label: 'Super admin', role: 'Trustees & Directors' },
                    { id: 'admin', label: 'Admin', role: 'Campus Leadership' },
                    { id: 'operator', label: 'Operator', role: 'Front-Desk Staff' }
                  ].map((sub) => {
                    const isSubActive = activeTab === 'organization' && activeOrgTopic === sub.id;
                    return (
                      <button
                        type="button"
                        key={sub.id}
                        role="menuitem"
                        className={`tut-dropdown-item ${isSubActive ? 'active' : ''}`}
                        onClick={() => {
                          setActiveTab('organization');
                          setActiveOrgTopic(sub.id);
                          setIsOrgDropdownOpen(false);
                          setSearchQuery('');
                        }}
                      >
                        <div className="tut-dropdown-text">
                          <span className="tut-dropdown-label">{sub.label}</span>
                          <small className="tut-dropdown-desc">{sub.role}</small>
                        </div>
                        {isSubActive && <Check size={14} className="tut-dropdown-check" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Other 4 roles */}
            {[
              { id: 'accountant', label: 'Accountant', icon: CreditCard },
              { id: 'transport-manager', label: 'Transport manager', icon: Bus },
              { id: 'teachers', label: 'Teacher', icon: GraduationCap },
              { id: 'parents', label: 'Parent', icon: Users }
            ].map((role) => {
              const RoleIcon = role.icon;
              const isActive = activeTab === role.id && !searchQuery;
              return (
                <button
                  type="button"
                  key={role.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`tut-role-pill ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab(role.id);
                    setIsOrgDropdownOpen(false);
                    setSearchQuery('');
                  }}
                >
                  <RoleIcon size={16} className="tut-role-icon" />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 2. Minimalist Clean Video Cards Grid (Direct Inline Playback, No Dark Shade) ── */}
      <section className="tut-aesthetic-section">
        <div className="tut-aesthetic-container">
          {searchQuery.trim() && (
            <div className="tut-search-meta-bar">
              <span className="tut-search-count">
                Found {filteredVideos.length} {filteredVideos.length === 1 ? 'tutorial' : 'tutorials'} for "<strong>{searchQuery}</strong>"
              </span>
              <button
                type="button"
                className="tut-clear-search-pill"
                onClick={() => setSearchQuery('')}
              >
                Clear search
              </button>
            </div>
          )}

          {filteredVideos.length === 0 ? (
            <div className="tut-no-results-box">
              <HelpCircle size={40} className="tut-no-results-icon" />
              <h3>No matching tutorials found for "{searchQuery}"</h3>
              <p>Try searching for terms like "fee", "attendance", "bus", "leave", "teacher", or "login".</p>
              <button
                type="button"
                className="tut-reset-filter-btn"
                onClick={() => setSearchQuery('')}
              >
                Show All Videos
              </button>
            </div>
          ) : (
            <div className="tut-cards-grid">
              {filteredVideos.map((video) => {
                const isPlaying = playingVideoId === video.id;

                return (
                  <div
                    key={video.id}
                    className={`tut-card-item ${isPlaying ? 'is-playing' : ''}`}
                    onClick={() => {
                      if (!isPlaying) {
                        setPlayingVideoId(video.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Play ${video.title} on page`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setPlayingVideoId(video.id);
                      }
                    }}
                  >
                    {/* Vertical Shorts Frame Thumbnail (Clean, Bright, NO Dark Shade) */}
                    <div className="tut-card-thumb-wrap">
                      {isPlaying ? (
                        <>
                          <iframe
                            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="tut-card-iframe"
                          />
                          <button
                            type="button"
                            className="tut-card-stop-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPlayingVideoId(null);
                            }}
                            title="Close Video"
                            aria-label="Close Video"
                          >
                            <X size={15} />
                          </button>
                        </>
                      ) : (
                        <>
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="tut-card-thumb"
                            loading="lazy"
                          />

                          {/* Frosted Play Button in Center */}
                          <div className="tut-card-play-btn" aria-hidden="true">
                            <Play size={18} fill="currentColor" />
                          </div>
                        </>
                      )}
                    </div>

                    {/* Below Thumbnail: Clean Typography & Metadata */}
                    <div className="tut-card-info">
                      <div className="tut-card-badge-row">
                        <span className="tut-card-step-badge">{video.step}</span>
                      </div>
                      <h3 className="tut-card-title">{video.title}</h3>
                      <p className="tut-card-meta">{video.meta}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Global Footer */}
      <LandingFooter />
    </div>
  );
};

export default Docs;
