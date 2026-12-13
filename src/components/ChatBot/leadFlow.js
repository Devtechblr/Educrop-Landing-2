/**
 * EduBot's guided questions for schools.
 *
 * After a school owner / principal or office staff member says who they are,
 * EduBot asks six short questions, one at a time, replies to each answer, and
 * ends with a summary the visitor can send to the EduCrop team:
 *   1. name  2. school  3. students  4. modules  5. phone  6. email
 *
 * Everything here is plain data + functions; ChatBot.jsx renders the messages.
 */
import { MODULES, estimatePrice, inr, tierRate } from '../../utils/chatEstimate';

export const LEAD_STEPS = ['name', 'school', 'students', 'modules', 'phone', 'email'];

export const SKIP_LABEL = 'Skip, I have a question';
export const START_LEAD_LABEL = 'Get a price for my school';
const STUDENT_PRESETS = ['About 200', 'About 500', 'About 1,000', '2,000+'];

let seq = 0;
const nextId = (tag) => `lead-${tag}-${Date.now()}-${(seq += 1)}`;

const bot = (tag, text, extra = {}) => ({
  id: nextId(tag),
  role: 'bot',
  text,
  timestamp: new Date(),
  ...extra,
});

const firstName = (name) => name.split(/\s+/)[0];

// ── Questions ──────────────────────────────────────
function question(step, answers) {
  const skip = { suggestions: [SKIP_LABEL], suggestionsLabel: '' };
  switch (step) {
    case 'name':
      return bot('q-name', '**1 of 6:** May I know your name?', skip);
    case 'school':
      return bot('q-school', '**2 of 6:** Which school or college are you from? You can add the city too.', skip);
    case 'students':
      return bot('q-students', '**3 of 6:** Roughly how many students study there?', {
        suggestions: [...STUDENT_PRESETS, SKIP_LABEL],
        suggestionsLabel: '',
      });
    case 'modules':
      return bot('q-modules', '**4 of 6:** Which parts of school work would you like EduCrop to handle? Pick all that apply.', {
        kind: 'modules',
      });
    case 'phone':
      return bot('q-phone', `**5 of 6:** What's the best phone number to reach you${answers.name ? `, ${firstName(answers.name)}` : ''}? We'll only use it to talk about EduCrop.`);
    case 'email':
      return bot('q-email', '**6 of 6:** And your email address, so we can send you the quote?');
    default:
      return null;
  }
}

// ── Reading answers ────────────────────────────────
function parseName(text) {
  const cleaned = text
    .replace(/^(hi|hello|hey)[,!.\s]+/i, '')
    .replace(/^(my name is|my name's|i am|i'm|im|this is|it's|its)\s+/i, '')
    .replace(/[^\p{L}\s.'-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length < 2 || cleaned.length > 60) return null;
  return cleaned.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
}

function parseSchool(text) {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  return cleaned.length >= 2 && cleaned.length <= 150 ? cleaned : null;
}

export function parseStudents(text) {
  const t = text.toLowerCase().replace(/,/g, '');
  const k = t.match(/(\d+(?:\.\d+)?)\s*k\b/);
  if (k) return Math.round(parseFloat(k[1]) * 1000);
  const n = t.match(/\d+/);
  if (!n) return null;
  const value = parseInt(n[0], 10);
  return value >= 1 && value <= 100000 ? value : null;
}

export function parseModules(text) {
  const t = text.toLowerCase();
  if (/\b(all|everything|every|full|complete)\b/.test(t)) return MODULES.map((m) => m.code);
  const found = [];
  if (/(ams|academic|attendance|exam|homework|result)/.test(t)) found.push('AMS');
  if (/(rms|fee|receipt|payment|salary|payroll)/.test(t)) found.push('RMS');
  if (/(tms|transport|bus|van|route)/.test(t)) found.push('TMS');
  if (/(vms|visitor|gate|security)/.test(t)) found.push('VMS');
  return found.length ? found : null;
}

export function parsePhone(text) {
  let digits = text.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function parseEmail(text) {
  const match = text.trim().match(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/i);
  return match ? match[0].toLowerCase() : null;
}

export const moduleNames = (codes) =>
  MODULES.filter((m) => codes.includes(m.code)).map((m) => m.name);

const formatPhone = (p) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

/** A typed question (not an answer) while the flow is running. */
export function looksLikeQuestion(text, step) {
  const t = text.trim();
  if (!t.endsWith('?')) return false;
  // A short "500?" or "ravi?" is still an answer
  return t.split(/\s+/).length >= 3 || !['students', 'phone'].includes(step);
}

// ── Flow ───────────────────────────────────────────
/** Messages to start the flow after the visitor said who they are. */
export function startLead(roleLabel) {
  return {
    lead: { step: 'name', answers: { role: roleLabel } },
    messages: [
      bot('intro', "Great! I'll ask **6 quick questions** so the EduCrop team can help you properly. It takes under a minute."),
      question('name', {}),
    ],
  };
}

/** Ask the current question again (e.g. after answering a side question). */
export function repeatQuestion(lead) {
  return question(lead.step, lead.answers);
}

/**
 * Handle the visitor's answer to the current question.
 * @returns {Promise<{ lead: object, messages: object[] }>}
 */
export async function answerLead(lead, text) {
  const { step } = lead;
  const answers = { ...lead.answers };
  const retry = (hint) => ({ lead, messages: [bot(`retry-${step}`, hint, step === 'modules' ? { kind: 'modules' } : {})] });

  switch (step) {
    case 'name': {
      const name = parseName(text);
      if (!name) return retry('Sorry, I didn\'t catch that. Could you type just your name?');
      answers.name = name;
      return {
        lead: { step: 'school', answers },
        messages: [bot('a-name', `Nice to meet you, **${firstName(name)}**! 😊`), question('school', answers)],
      };
    }

    case 'school': {
      const school = parseSchool(text);
      if (!school) return retry('Could you type your school or college name?');
      answers.school = school;
      return {
        lead: { step: 'students', answers },
        messages: [bot('a-school', `**${school}**, lovely. Thanks!`), question('students', answers)],
      };
    }

    case 'students': {
      const students = parseStudents(text);
      if (!students) {
        return {
          lead,
          messages: [bot('retry-students', 'A rough number is fine, for example **450**.', {
            suggestions: [...STUDENT_PRESETS, SKIP_LABEL],
            suggestionsLabel: '',
          })],
        };
      }
      answers.students = students;
      const size = students <= 200 ? 'a smaller school' : students <= 1000 ? 'a mid-sized school' : 'a large school';
      return {
        lead: { step: 'modules', answers },
        messages: [
          bot('a-students', `**${students.toLocaleString('en-IN')} students**, that's ${size}. For your size, all four modules together cost **${inr(tierRate(students))} per student a year**, and bigger schools pay less per student.`),
          question('modules', answers),
        ],
      };
    }

    case 'modules': {
      const codes = parseModules(text);
      if (!codes) return retry('Please pick at least one, or choose **All four**.');
      answers.modules = codes;
      const { perStudent, yearly } = await estimatePrice(answers.students, codes);
      answers.estimate = yearly;
      const names = moduleNames(codes);
      const which = codes.length === MODULES.length ? 'all four modules' : names.join(', ');
      return {
        lead: { step: 'phone', answers },
        messages: [
          bot('a-modules', `Here's a quick estimate for **${answers.students.toLocaleString('en-IN')} students** with ${which}:\n\n**${inr(yearly)} a year** + GST (about ${inr(perStudent)} per student).\n\nYour final price comes in a written quote.`),
          question('phone', answers),
        ],
      };
    }

    case 'phone': {
      const phone = parsePhone(text);
      if (!phone) return retry('That doesn\'t look like a 10-digit mobile number. Could you check it? For example **98765 43210**.');
      answers.phone = phone;
      return {
        lead: { step: 'email', answers },
        messages: [bot('a-phone', 'Got it, thank you.'), question('email', answers)],
      };
    }

    case 'email': {
      const email = parseEmail(text);
      if (!email) return retry('Hmm, that email doesn\'t look right. Could you check it? For example **name@school.com**.');
      answers.email = email;
      return {
        lead: { step: 'review', answers },
        messages: [
          bot('summary', `Thank you, **${firstName(answers.name)}**! Here's what I'll send to the EduCrop team:`, {
            kind: 'lead-summary',
            lead: answers,
            status: 'idle',
            noSpeech: true,
          }),
        ],
      };
    }

    default:
      return { lead, messages: [] };
  }
}

/** Rows shown in the summary card. */
export function summaryRows(a) {
  return [
    ['Name', a.name],
    ['School', a.school],
    ['Students', a.students?.toLocaleString('en-IN')],
    ['Modules', moduleNames(a.modules || []).join(', ')],
    ['Estimate', a.estimate ? `${inr(a.estimate)} a year + GST` : '—'],
    ['Phone', a.phone ? formatPhone(a.phone) : ''],
    ['Email', a.email],
  ];
}

/** Send the answers to the EduCrop team (same email function as the Contact form). */
export async function sendLead(a) {
  const body = {
    organizationName: a.school,
    contactPerson: a.name,
    mailId: a.email,
    contactNo: formatPhone(a.phone),
    studentCount: String(a.students),
    message: [
      'Sent from the EduBot chat on the website.',
      `Role: ${a.role || '—'}`,
      `Modules: ${moduleNames(a.modules || []).join(', ')}`,
      `Estimate shown: ${a.estimate ? `${inr(a.estimate)} a year + GST` : '—'}`,
    ].join('\n'),
  };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch('/.netlify/functions/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.success !== false;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** WhatsApp link with the answers already typed, as a backup to email. */
export function whatsappLink(a, phoneNumber = '917337840612') {
  const text = [
    'Hi EduCrop, I would like a demo and quote.',
    ...summaryRows(a).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
  ].join('\n');
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
}

export function thankYouMessage(a) {
  return bot('sent', `Sent! 🎉 The EduCrop team will call you on **${formatPhone(a.phone)}** soon to set up your free demo.\n\nMeanwhile, feel free to ask me anything about EduCrop.`, {
    suggestions: ['What modules does EduCrop have?', 'How long does it take to go live?', 'Is our school data secure?'],
    suggestionsLabel: 'You can also ask:',
  });
}

export function skippedMessage() {
  return bot('skipped', 'Sure! Ask me anything about EduCrop and I\'ll do my best to help.', {
    suggestions: ['How much does EduCrop cost?', 'What modules does EduCrop have?', START_LEAD_LABEL],
    suggestionsLabel: 'Popular questions:',
  });
}
