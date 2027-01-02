import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, X, Play, HelpCircle, Globe, ChevronDown, Check
} from 'lucide-react';
import LandingFooter from '../components/LandingFooter';
import './Docs.css';

// Official @Educropblr YouTube tutorials for Parents
const YOUTUBE_VIDEOS = [
  {
    id: '9p8koLMgBo4',
    step: 'Step 1/8',
    title: 'How to Register & Log In to Parent App',
    meta: 'Setup & Onboarding · 1 min',
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'app', 'quick', 'setup', 'onboarding', 'account', 'password', 'sign in', 'signup', 'auth', 'mobile'],
    thumbnail: 'https://img.youtube.com/vi/9p8koLMgBo4/hqdefault.jpg',
    url: 'https://youtube.com/shorts/9p8koLMgBo4'
  },
  {
    id: 'GzcLxVdJO7A',
    step: 'Step 2/8',
    title: "Child's Entire School Day at a Glance",
    meta: 'Daily Dashboard · 1 min',
    keywords: ['child', 'children', 'school', 'day', 'glance', 'dashboard', 'events', 'timetable', 'live', 'today', 'daily', 'overview', 'summary', 'home'],
    thumbnail: 'https://img.youtube.com/vi/GzcLxVdJO7A/hqdefault.jpg',
    url: 'https://youtube.com/shorts/GzcLxVdJO7A'
  },
  {
    id: 'Xutksni1hA0',
    step: 'Step 3/8',
    title: 'Track Attendance, Announcements & Results',
    meta: 'Academics & Roll Call · 1 min',
    keywords: ['attendance', 'roll call', 'announcements', 'announcement', 'results', 'marks', 'grade', 'grades', 'notice', 'circular', 'absent', 'present', 'report card', 'exam', 'academics'],
    thumbnail: 'https://img.youtube.com/vi/Xutksni1hA0/hqdefault.jpg',
    url: 'https://youtube.com/shorts/Xutksni1hA0'
  },
  {
    id: 'y6wJypEXN-I',
    step: 'Step 4/8',
    title: 'Track Assignments & School Fees Easily',
    meta: 'Fee Ledgers & Tasks · 1 min',
    keywords: ['assignments', 'assignment', 'homework', 'fees', 'fee', 'school fees', 'pay', 'payment', 'tuition', 'receipt', 'due', 'dues', 'ledger', 'balance', 'tasks', 'online payment'],
    thumbnail: 'https://img.youtube.com/vi/y6wJypEXN-I/hqdefault.jpg',
    url: 'https://youtube.com/shorts/y6wJypEXN-I'
  },
  {
    id: '6sAe0OJg5so',
    step: 'Step 5/8',
    title: 'Calendar, Student Profile & Sibling Switcher',
    meta: 'Family Profiles · 1 min',
    keywords: ['calendar', 'student', 'profile', 'sibling', 'switcher', 'switch', 'family', 'multiple children', 'holidays', 'events', 'academic calendar', 'settings', 'kids'],
    thumbnail: 'https://img.youtube.com/vi/6sAe0OJg5so/hqdefault.jpg',
    url: 'https://youtube.com/shorts/6sAe0OJg5so'
  },
  {
    id: 'VvYuYp55nwc',
    step: 'Step 6/8',
    title: 'Apply for Student Leave in Seconds',
    meta: 'Leave Management · 1 min',
    keywords: ['leave', 'apply', 'student leave', 'sick leave', 'absence', 'permission', 'holiday', 'approval', 'request', 'status', 'apply leave'],
    thumbnail: 'https://img.youtube.com/vi/VvYuYp55nwc/hqdefault.jpg',
    url: 'https://youtube.com/shorts/VvYuYp55nwc'
  },
  {
    id: 'sgKhmSeYf8w',
    step: 'Step 7/8',
    title: 'Message Teachers & Track Query Replies',
    meta: 'Teacher Communication · 1 min',
    keywords: ['message', 'chat', 'messages', 'teachers', 'teacher', 'queries', 'query', 'replies', 'reply', 'communication', 'ask', 'inquiry', 'contact teacher', 'doubt'],
    thumbnail: 'https://img.youtube.com/vi/sgKhmSeYf8w/hqdefault.jpg',
    url: 'https://youtube.com/shorts/sgKhmSeYf8w'
  },
  {
    id: 'AdzIDMSf0fo',
    step: 'Step 8/8',
    title: 'Live School Bus GPS & Digital Gate Pass',
    meta: 'Fleet & Gate Security · 1 min',
    keywords: ['bus', 'school bus', 'gps', 'live tracking', 'transport', 'gate pass', 'visitor', 'security', 'pickup', 'drop', 'driver', 'route', 'stops'],
    thumbnail: 'https://img.youtube.com/vi/AdzIDMSf0fo/hqdefault.jpg',
    url: 'https://youtube.com/shorts/AdzIDMSf0fo'
  }
];

const TUTORIAL_LANGUAGES = [
  { id: 'english', label: 'English', native: 'Default' },
  { id: 'tamil', label: 'Tamil', native: 'தமிழ்' },
  { id: 'kannada', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { id: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { id: 'malayalam', label: 'Malayalam', native: 'മലയാളം' },
];

// Official @Educropblr Kannada YouTube tutorials for Parents (Playlist: PLJ5x1Mn7QQbc)
const KANNADA_YOUTUBE_VIDEOS = [
  {
    id: '3Jfddsur8vM',
    step: 'Step 1/8',
    title: "Parent's Portal Login",
    meta: 'Kannada · Setup & Onboarding',
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'portal', 'app', 'setup', 'onboarding', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/3Jfddsur8vM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=3Jfddsur8vM&list=PLJ5x1Mn7QQbc'
  },
  {
    id: '4jJshBgfvFg',
    step: 'Step 2/8',
    title: "Parent's Dashboard",
    meta: 'Kannada · Daily Dashboard',
    keywords: ['child', 'school', 'day', 'dashboard', 'timetable', 'overview', 'home', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/4jJshBgfvFg/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=4jJshBgfvFg&list=PLJ5x1Mn7QQbc'
  },
  {
    id: '9bXDm6lWqek',
    step: 'Step 3/8',
    title: "Parent's Attendance, Announcements, Results",
    meta: 'Kannada · Academics & Roll Call',
    keywords: ['attendance', 'announcements', 'results', 'marks', 'grade', 'exam', 'academics', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/9bXDm6lWqek/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=9bXDm6lWqek&list=PLJ5x1Mn7QQbc'
  },
  {
    id: 'LZI9Qd07lzo',
    step: 'Step 4/8',
    title: "Parent's Assignments, Fees",
    meta: 'Kannada · Fee Ledgers & Tasks',
    keywords: ['assignments', 'homework', 'fees', 'fee', 'payment', 'receipt', 'due', 'ledger', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/LZI9Qd07lzo/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=LZI9Qd07lzo&list=PLJ5x1Mn7QQbc'
  },
  {
    id: 'eM7dvV76qBs',
    step: 'Step 5/8',
    title: "Parent's Calendar, Profile",
    meta: 'Kannada · Family Profiles',
    keywords: ['calendar', 'student', 'profile', 'sibling', 'holidays', 'events', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/eM7dvV76qBs/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=eM7dvV76qBs&list=PLJ5x1Mn7QQbc'
  },
  {
    id: 'P5P4wZJs-Ck',
    step: 'Step 6/8',
    title: "Parent's Leaves",
    meta: 'Kannada · Leave Management',
    keywords: ['leave', 'apply', 'student leave', 'sick leave', 'absence', 'approval', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/P5P4wZJs-Ck/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=P5P4wZJs-Ck&list=PLJ5x1Mn7QQbc'
  },
  {
    id: 'AYS75WhTrSw',
    step: 'Step 7/8',
    title: "Parent's Queries",
    meta: 'Kannada · Teacher Communication',
    keywords: ['message', 'chat', 'teachers', 'queries', 'query', 'replies', 'communication', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/AYS75WhTrSw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=AYS75WhTrSw&list=PLJ5x1Mn7QQbc'
  },
  {
    id: 'U2uzcjoJ6C0',
    step: 'Step 8/8',
    title: "Parent's Gate Pass, Transport",
    meta: 'Kannada · Fleet & Gate Security',
    keywords: ['bus', 'school bus', 'gps', 'transport', 'gate pass', 'visitor', 'security', 'kannada'],
    thumbnail: 'https://img.youtube.com/vi/U2uzcjoJ6C0/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=U2uzcjoJ6C0&list=PLJ5x1Mn7QQbc'
  }
];

// Official @Educropblr Hindi YouTube tutorials for Parents (Playlist: PLPDs63aYB0mY)
const HINDI_YOUTUBE_VIDEOS = [
  {
    id: 'UASXmCWv1jg',
    step: 'Step 1/8',
    title: "Parent's Portal Login",
    meta: 'Hindi · Setup & Onboarding',
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'portal', 'app', 'setup', 'onboarding', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/UASXmCWv1jg/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=UASXmCWv1jg&list=PLPDs63aYB0mY'
  },
  {
    id: 'BI5wHqKvAvI',
    step: 'Step 2/8',
    title: "Parent's Dashboard",
    meta: 'Hindi · Daily Dashboard',
    keywords: ['child', 'school', 'day', 'dashboard', 'timetable', 'overview', 'home', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/BI5wHqKvAvI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=BI5wHqKvAvI&list=PLPDs63aYB0mY'
  },
  {
    id: 'nyFYCWH6nCA',
    step: 'Step 3/8',
    title: "Parent's Attendance, Announcements, Results",
    meta: 'Hindi · Academics & Roll Call',
    keywords: ['attendance', 'announcements', 'results', 'marks', 'grade', 'exam', 'academics', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/nyFYCWH6nCA/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=nyFYCWH6nCA&list=PLPDs63aYB0mY'
  },
  {
    id: 'N39QSJf9Q74',
    step: 'Step 4/8',
    title: "Parent's Assignments, Fees",
    meta: 'Hindi · Fee Ledgers & Tasks',
    keywords: ['assignments', 'homework', 'fees', 'fee', 'payment', 'receipt', 'due', 'ledger', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/N39QSJf9Q74/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=N39QSJf9Q74&list=PLPDs63aYB0mY'
  },
  {
    id: 'jqJe7e-BJYw',
    step: 'Step 5/8',
    title: "Parent's Calendar, Profile",
    meta: 'Hindi · Family Profiles',
    keywords: ['calendar', 'student', 'profile', 'sibling', 'holidays', 'events', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/jqJe7e-BJYw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=jqJe7e-BJYw&list=PLPDs63aYB0mY'
  },
  {
    id: 'jqfLiNOKW2M',
    step: 'Step 6/8',
    title: "Parent's Leaves",
    meta: 'Hindi · Leave Management',
    keywords: ['leave', 'apply', 'student leave', 'sick leave', 'absence', 'approval', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/jqfLiNOKW2M/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=jqfLiNOKW2M&list=PLPDs63aYB0mY'
  },
  {
    id: 'bRqUQpJx-Ro',
    step: 'Step 7/8',
    title: "Parent's Queries",
    meta: 'Hindi · Teacher Communication',
    keywords: ['message', 'chat', 'teachers', 'queries', 'query', 'replies', 'communication', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/bRqUQpJx-Ro/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=bRqUQpJx-Ro&list=PLPDs63aYB0mY'
  },
  {
    id: 'rqYl20sjbgQ',
    step: 'Step 8/8',
    title: "Parent's Gate Pass, Transport",
    meta: 'Hindi · Fleet & Gate Security',
    keywords: ['bus', 'school bus', 'gps', 'transport', 'gate pass', 'visitor', 'security', 'hindi'],
    thumbnail: 'https://img.youtube.com/vi/rqYl20sjbgQ/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=rqYl20sjbgQ&list=PLPDs63aYB0mY'
  }
];

// Official @Educropblr Tamil YouTube tutorials for Parents (Playlist: PLBAIdDHBtVZs)
const TAMIL_YOUTUBE_VIDEOS = [
  {
    id: 'Tz6SG9GA3GE',
    step: 'Step 1/8',
    title: "Parent's Login Portal",
    meta: 'Tamil · Setup & Onboarding',
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'portal', 'app', 'setup', 'onboarding', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/Tz6SG9GA3GE/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=Tz6SG9GA3GE&list=PLBAIdDHBtVZs'
  },
  {
    id: 'nnMbTis_f5A',
    step: 'Step 2/8',
    title: 'Parents Dashboard',
    meta: 'Tamil · Daily Dashboard',
    keywords: ['child', 'school', 'day', 'dashboard', 'timetable', 'overview', 'home', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/nnMbTis_f5A/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=nnMbTis_f5A&list=PLBAIdDHBtVZs'
  },
  {
    id: '9Eng5grCeeM',
    step: 'Step 3/8',
    title: "Parent's Attendance, Announcements, Results",
    meta: 'Tamil · Academics & Roll Call',
    keywords: ['attendance', 'announcements', 'results', 'marks', 'grade', 'exam', 'academics', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/9Eng5grCeeM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=9Eng5grCeeM&list=PLBAIdDHBtVZs'
  },
  {
    id: 'IcAXO7YuRKw',
    step: 'Step 4/8',
    title: "Parent's Assignments, Fees",
    meta: 'Tamil · Fee Ledgers & Tasks',
    keywords: ['assignments', 'homework', 'fees', 'fee', 'payment', 'receipt', 'due', 'ledger', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/IcAXO7YuRKw/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=IcAXO7YuRKw&list=PLBAIdDHBtVZs'
  },
  {
    id: 'xXHUhHg8XVk',
    step: 'Step 5/8',
    title: "Parent's Calendar, Profile",
    meta: 'Tamil · Family Profiles',
    keywords: ['calendar', 'student', 'profile', 'sibling', 'holidays', 'events', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/xXHUhHg8XVk/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=xXHUhHg8XVk&list=PLBAIdDHBtVZs'
  },
  {
    id: 'avS4h-_qiLM',
    step: 'Step 6/8',
    title: "Parent's Leaves",
    meta: 'Tamil · Leave Management',
    keywords: ['leave', 'apply', 'student leave', 'sick leave', 'absence', 'approval', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/avS4h-_qiLM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=avS4h-_qiLM&list=PLBAIdDHBtVZs'
  },
  {
    id: 'qQ-h7kXDItI',
    step: 'Step 7/8',
    title: "Parent's Queries",
    meta: 'Tamil · Teacher Communication',
    keywords: ['message', 'chat', 'teachers', 'queries', 'query', 'replies', 'communication', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/qQ-h7kXDItI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=qQ-h7kXDItI&list=PLBAIdDHBtVZs'
  },
  {
    id: 'mfZHoSOzPsM',
    step: 'Step 8/8',
    title: "Parent's Gate Pass, Transport",
    meta: 'Tamil · Fleet & Gate Security',
    keywords: ['bus', 'school bus', 'gps', 'transport', 'gate pass', 'visitor', 'security', 'tamil'],
    thumbnail: 'https://img.youtube.com/vi/mfZHoSOzPsM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=mfZHoSOzPsM&list=PLBAIdDHBtVZs'
  }
];

// Official @Educropblr Malayalam YouTube tutorials for Parents (Playlist: PLHxUz04dmzIQ)
const MALAYALAM_YOUTUBE_VIDEOS = [
  {
    id: 'm0zXBcxrTvs',
    step: 'Step 1/7',
    title: "Parent's Login Portal",
    meta: 'Malayalam · Setup & Onboarding',
    keywords: ['register', 'registration', 'login', 'log in', 'parent', 'portal', 'app', 'setup', 'onboarding', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/m0zXBcxrTvs/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=m0zXBcxrTvs&list=PLHxUz04dmzIQ'
  },
  {
    id: 'OfZQLptonJ0',
    step: 'Step 2/7',
    title: "Parent's Dashboard",
    meta: 'Malayalam · Daily Dashboard',
    keywords: ['child', 'school', 'day', 'dashboard', 'timetable', 'overview', 'home', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/OfZQLptonJ0/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=OfZQLptonJ0&list=PLHxUz04dmzIQ'
  },
  {
    id: 'b26BlyRX9LE',
    step: 'Step 3/7',
    title: "Parent's Results",
    meta: 'Malayalam · Academics & Results',
    keywords: ['results', 'result', 'marks', 'grade', 'exam', 'academics', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/b26BlyRX9LE/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=b26BlyRX9LE&list=PLHxUz04dmzIQ'
  },
  {
    id: 'CFOyO0BVdUQ',
    step: 'Step 4/7',
    title: "Parent's Assignments",
    meta: 'Malayalam · Homework & Tasks',
    keywords: ['assignments', 'assignment', 'homework', 'tasks', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/CFOyO0BVdUQ/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=CFOyO0BVdUQ&list=PLHxUz04dmzIQ'
  },
  {
    id: 'T9R_IqclNfM',
    step: 'Step 5/7',
    title: "Parent's Profile",
    meta: 'Malayalam · Family Profiles',
    keywords: ['student', 'profile', 'sibling', 'account', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/T9R_IqclNfM/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=T9R_IqclNfM&list=PLHxUz04dmzIQ'
  },
  {
    id: 'TkowWNy2vNI',
    step: 'Step 6/7',
    title: "Parent's Queries",
    meta: 'Malayalam · Teacher Communication',
    keywords: ['message', 'chat', 'teachers', 'queries', 'query', 'replies', 'communication', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/TkowWNy2vNI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=TkowWNy2vNI&list=PLHxUz04dmzIQ'
  },
  {
    id: 'ShU0WTka4r8',
    step: 'Step 7/7',
    title: "Parent's Gate Pass",
    meta: 'Malayalam · Gate Security',
    keywords: ['gate pass', 'gatepass', 'visitor', 'security', 'malayalam'],
    thumbnail: 'https://img.youtube.com/vi/ShU0WTka4r8/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=ShU0WTka4r8&list=PLHxUz04dmzIQ'
  }
];

// Language-specific parent tutorial video lists; add regional YouTube entries under each key
const TUTORIAL_VIDEOS_BY_LANGUAGE = {
  english: YOUTUBE_VIDEOS,
  tamil: TAMIL_YOUTUBE_VIDEOS,
  kannada: KANNADA_YOUTUBE_VIDEOS,
  hindi: HINDI_YOUTUBE_VIDEOS,
  malayalam: MALAYALAM_YOUTUBE_VIDEOS,
};

const Docs = () => {
  const searchInputRef = useRef(null);
  const langDropdownRef = useRef(null);

  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingVideoId, setPlayingVideoId] = useState(null); // Inline active video

  const activeLanguageMeta =
    TUTORIAL_LANGUAGES.find((lang) => lang.id === selectedLanguage) || TUTORIAL_LANGUAGES[0];

  // Close Language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Escape key to close dropdown, stop playing video, or clear search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isLangDropdownOpen) {
          setIsLangDropdownOpen(false);
        } else if (playingVideoId) {
          setPlayingVideoId(null);
        } else if (searchQuery) {
          setSearchQuery('');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLangDropdownOpen, playingVideoId, searchQuery]);

  // High-performance instant search scoped to the active language's parent tutorials
  const languageVideos = useMemo(
    () => TUTORIAL_VIDEOS_BY_LANGUAGE[selectedLanguage] || [],
    [selectedLanguage]
  );

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return languageVideos;

    return languageVideos.filter((v) => {
      const titleMatch = v.title.toLowerCase().includes(q);
      const stepMatch = v.step.toLowerCase().includes(q);
      const metaMatch = v.meta.toLowerCase().includes(q);
      const keywordMatch = v.keywords?.some((k) => k.toLowerCase().includes(q));
      return titleMatch || stepMatch || metaMatch || keywordMatch;
    });
  }, [languageVideos, searchQuery]);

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

          {/* Search Bar + Language Selector Row */}
          <div className="tut-controls-row">
            <div className="tut-search-bar">
              <Search size={18} className="tut-search-icon" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search parent guides: login, attendance, fees, leave, or bus GPS..."
                aria-label="Search parent tutorials"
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

            <div className="tut-lang-dropdown-wrapper" ref={langDropdownRef}>
              <button
                type="button"
                className={`tut-lang-trigger ${isLangDropdownOpen ? 'open' : ''}`}
                onClick={() => setIsLangDropdownOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isLangDropdownOpen}
                aria-label={`Select tutorial language (current: ${activeLanguageMeta.label})`}
              >
                <Globe size={16} className="tut-lang-icon" aria-hidden="true" />
                <span className="tut-lang-label">{activeLanguageMeta.label}</span>
                <ChevronDown size={14} className={`tut-chevron ${isLangDropdownOpen ? 'open' : ''}`} aria-hidden="true" />
              </button>

              {isLangDropdownOpen && (
                <div className="tut-subtopic-dropdown tut-lang-menu" role="listbox" aria-label="Tutorial languages">
                  {TUTORIAL_LANGUAGES.map((lang) => {
                    const isSelected = selectedLanguage === lang.id;
                    return (
                      <button
                        type="button"
                        key={lang.id}
                        role="option"
                        aria-selected={isSelected}
                        className={`tut-dropdown-item ${isSelected ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedLanguage(lang.id);
                          setPlayingVideoId(null);
                          setIsLangDropdownOpen(false);
                        }}
                      >
                        <div className="tut-dropdown-text">
                          <span className="tut-dropdown-label">{lang.label}</span>
                          <small className="tut-dropdown-desc">{lang.native}</small>
                        </div>
                        {isSelected && <Check size={14} className="tut-dropdown-check" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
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

          {languageVideos.length === 0 ? (
            <div className="tut-no-results-box">
              <Globe size={40} className="tut-no-results-icon" />
              <h3>{activeLanguageMeta.label} Parent Tutorials Coming Soon</h3>
              <p>
                Walkthrough videos in {activeLanguageMeta.label} ({activeLanguageMeta.native}) are being prepared.
                You can watch all parent guides in English right away.
              </p>
              <button
                type="button"
                className="tut-reset-filter-btn"
                onClick={() => {
                  setSelectedLanguage('english');
                  setSearchQuery('');
                }}
              >
                Switch to English Tutorials
              </button>
            </div>
          ) : filteredVideos.length === 0 ? (
            <div className="tut-no-results-box">
              <HelpCircle size={40} className="tut-no-results-icon" />
              <h3>No matching tutorials found for "{searchQuery}"</h3>
              <p>Try searching for terms like "fee", "attendance", "bus", "leave", "message", or "login".</p>
              <button
                type="button"
                className="tut-reset-filter-btn"
                onClick={() => setSearchQuery('')}
              >
                Show All Parent Tutorials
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
