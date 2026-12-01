/**
 * EduCrop tutorial playlists shown on /tutorials.
 *
 * To publish a tutorial, paste its YouTube video id (the 11 characters after
 * `watch?v=` or `/shorts/`) into `youtubeId`. Items without an id show as
 * "Coming soon". `duration` is optional, e.g. '4:20'.
 *
 * `cover` is the short text printed in the blue box of the lesson's
 * thumbnail (keep it to 2–4 words; shown in capitals).
 */

export const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@educropblr';

/* Printed on every thumbnail */
export const COVER_FOOTER = 'Powered by Dev Creations & Solutions';
export const APP_VERSION = 'V 1.0.2';

/* Path shown when the page opens */
export const DEFAULT_TRACK = 'parents';

export const TRACKS = [
  {
    id: 'parents',
    label: 'Parents',
    shortLabel: 'Parents',
    icon: 'Users',
    title: 'Parent’s portal',
    description: 'Stay connected with your child’s school day — attendance, fees, the school bus and more.',
    updated: '30 Nov 2026',
    videos: [
      { title: 'Parent’s portal complete walkthrough', cover: 'Parent’s portal walkthrough', topic: 'Overview', youtubeId: 'Z2mOs2LEP0E' },
      { title: 'How to register and log in to the parent app', cover: 'Register & log in', topic: 'Getting started', youtubeId: '9p8koLMgBo4' },
      { title: 'Your child’s entire school day at a glance', cover: 'Parent’s dashboard', topic: 'Dashboard', youtubeId: 'GzcLxVdJO7A' },
      { title: 'Track attendance, announcements and results', cover: 'Attendance & results', topic: 'Academics', youtubeId: 'Xutksni1hA0' },
      { title: 'Track assignments and school fees', cover: 'Assignments & fees', topic: 'Assignments & fees', youtubeId: 'y6wJypEXN-I' },
      { title: 'School calendar, student profile and sibling switcher', cover: 'Calendar & profile', topic: 'Profile', youtubeId: '6sAe0OJg5so' },
      { title: 'Live school bus details and digital gate pass', cover: 'Bus & gate pass', topic: 'Transport', youtubeId: 'AdzIDMSf0fo' },
      { title: 'Apply for student leave in seconds', cover: 'Apply for leave', topic: 'Leave', youtubeId: 'VvYuYp55nwc' },
      { title: 'Message teachers and track query replies', cover: 'Parent’s dashboard queries', topic: 'Communication', youtubeId: 'sgKhmSeYf8w' },
    ],
  },
  {
    id: 'teachers',
    label: 'Teachers',
    shortLabel: 'Teachers',
    icon: 'GraduationCap',
    title: 'Teacher training',
    description: 'Everything a class teacher needs, from the first login to grades and announcements.',
    updated: '',
    videos: [
      { title: 'Logging in to the teacher app', cover: 'Teacher login', topic: 'Getting started', youtubeId: '' },
      { title: 'Marking daily attendance in seconds', cover: 'Daily attendance', topic: 'AMS · Attendance', youtubeId: '' },
      { title: 'Sharing assignments and study material', cover: 'Assignments', topic: 'AMS · Assignments', youtubeId: '' },
      { title: 'Entering exam grades and results', cover: 'Exam results', topic: 'AMS · Results', youtubeId: '' },
      { title: 'Sending announcements to your class', cover: 'Announcements', topic: 'Communication', youtubeId: '' },
      { title: 'Approving leave requests and gate passes', cover: 'Leave & gate pass', topic: 'Approvals', youtubeId: '' },
      { title: 'Registering a new student in your class', cover: 'Add a student', topic: 'Students', youtubeId: '' },
    ],
  },
  {
    id: 'admin',
    label: 'Organization & Admin',
    shortLabel: 'Admin',
    icon: 'Building',
    title: 'Organization & Admin training',
    description: 'Set up your institution, configure every module and keep management informed.',
    updated: '',
    videos: [
      { title: 'Setting up your school on EduCrop', cover: 'School setup', topic: 'Getting started', youtubeId: '' },
      { title: 'Adding staff, classes and sections', cover: 'Staff & classes', topic: 'Getting started', youtubeId: '' },
      { title: 'Importing student records from Excel', cover: 'Import students', topic: 'Getting started', youtubeId: '' },
      { title: 'Creating fee structures and receipts', cover: 'Fee structures', topic: 'RMS · Fees', youtubeId: '' },
      { title: 'Planning bus routes and live tracking', cover: 'Bus routes', topic: 'TMS · Transport', youtubeId: '' },
      { title: 'Checking in visitors at the gate', cover: 'Visitor check-in', topic: 'VMS · Visitors', youtubeId: '' },
      { title: 'Principal dashboard and monthly reports', cover: 'Principal reports', topic: 'Reports', youtubeId: '' },
    ],
  },
];
