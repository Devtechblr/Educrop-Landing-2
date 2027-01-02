/**
 * The opening questions, asked one at a time. They run in the browser with recorded
 * voices, so the next question starts at once and never waits for the AI server.
 */
const SCHOOL_STEPS = ['role', 'name', 'phone', 'school', 'students'];
const PARENT_STEPS = ['role', 'name', 'phone'];

export const ROLES = ['owner', 'principal', 'teacher', 'parent'];

export function nextStep(step, role) {
  const steps = role === 'parent' ? PARENT_STEPS : SCHOOL_STEPS;
  return steps[steps.indexOf(step) + 1] || null;
}

// "Head teacher" must match principal before teacher
const ROLE_WORDS = [
  ['principal', /principal|head\s?master|head\s?mistress|head teacher|vice.?principal|ಪ್ರಿನ್ಸಿಪಾಲ್|ಪ್ರಿನ್ಸಿಪಲ್|ಪ್ರಾಂಶುಪಾಲ|ಮುಖ್ಯ\s?(?:ಶಿಕ್ಷಕ|ೋಪಾಧ್ಯಾಯ)|ಮುಖ್ಯೋಪಾಧ್ಯಾಯ|प्रिंसिपल|प्रिंसीपल|प्रधानाचार्य|प्रधानाध्यापक|हेड\s?मास्टर|பிரின்சிபால்|பிரின்சிபல்|முதல்வர்|தலைமை\s?ஆசிரிய/i],
  ['owner', /owner|own (?:a|the|this)|chairman|chairperson|founder|director|management|trustee|correspondent|run a (?:school|college)|ಮಾಲೀಕ|ಮಾಲಿಕ|ಓನರ್|ಸಂಸ್ಥಾಪಕ|ಅಧ್ಯಕ್ಷ|मालिक|ओनर|संस्थापक|चेयरमैन|डायरेक्टर|உரிமையாளர்|ஓனர்|நிறுவனர்|தாளாளர்/i],
  ['teacher', /teacher|lecturer|professor|ಶಿಕ್ಷಕ|ಟೀಚರ್|ಅಧ್ಯಾಪಕ|ಉಪನ್ಯಾಸಕ|शिक्षक|शिक्षिका|टीचर|अध्यापक|अध्यापिका|ஆசிரிய|டீச்சர்/i],
  ['parent', /parent|father|mother|\b(?:dad|mom|mum)\b|guardian|my (?:son|daughter|child|kid)|ಪೋಷಕ|ಪಾಲಕ|ತಂದೆ|ತಾಯಿ|ಪೇರೆಂಟ್|अभिभावक|माता|पिता|पापा|मम्मी|पेरेंट|பெற்றோர்|அப்பா|அம்மா|பேரண்ட்/i],
];

export const parseRole = (heard) => ROLE_WORDS.find(([, words]) => words.test(heard))?.[0] || null;

const DIGIT_WORDS = [
  ['0', 'zero oh o ಸೊನ್ನೆ ಶೂನ್ಯ ಝೀರೋ ಜೀರೋ ಜೀರೊ शून्य ज़ीरो जीरो பூஜ்ஜியம் பூஜ்யம் ஜீரோ சைபர்'],
  ['1', 'one ಒಂದು ಒನ್ ವನ್ एक वन ஒன்று ஒண்ணு ஒன்னு ஒன்'],
  ['2', 'two to too ಎರಡು ಟೂ ಟು दो टू இரண்டு ரெண்டு டூ'],
  ['3', 'three ಮೂರು ತ್ರೀ ಥ್ರೀ तीन थ्री மூன்று மூணு த்ரீ'],
  ['4', 'four for ನಾಲ್ಕು ಫೋರ್ चार फोर நான்கு நாலு ஃபோர் போர்'],
  ['5', 'five ಐದು ಫೈವ್ पांच पाँच फाइव ஐந்து அஞ்சு ஃபைவ் பைவ்'],
  ['6', 'six ಆರು ಸಿಕ್ಸ್ छह छः छे सिक्स ஆறு சிக்ஸ்'],
  ['7', 'seven ಏಳು ಸೆವೆನ್ ಸೆವನ್ सात सेवन ஏழு செவன்'],
  ['8', 'eight ate ಎಂಟು ಎಯ್ಟ್ ಏಟ್ आठ एट எட்டு எயிட் எய்ட்'],
  ['9', 'nine ಒಂಬತ್ತು ನೈನ್ नौ नाइन ஒன்பது நைன்'],
];
const WORD_TO_DIGIT = new Map(DIGIT_WORDS.flatMap(([d, words]) => words.split(' ').map((w) => [w.normalize('NFC'), d])));
const REPEATS = new Map([
  ...['double', 'ಡಬಲ್', 'डबल', 'டபுள்'].map((w) => [w, 2]),
  ...['triple', 'ಟ್ರಿಪಲ್', 'ट्रिपल', 'டிரிபிள்'].map((w) => [w, 3]),
]);
const ZEROS = [0x0966, 0x0be6, 0x0ce6]; // Devanagari, Tamil and Kannada digit zero

/** Kannada, Hindi and Tamil numerals to 0-9. */
export const toAsciiDigits = (text) => text.replace(/[\u0966-\u096f\u0be6-\u0bef\u0ce6-\u0cef]/g, (ch) => {
  const code = ch.codePointAt(0);
  return String(code - ZEROS.find((zero) => code >= zero && code < zero + 10));
});

/** Every digit in what was said: "nine double eight", "98765 43210", "ಒಂಬತ್ತು ಎಂಟು". */
export function spokenDigits(heard) {
  let out = '';
  let repeat = 1;
  toAsciiDigits(heard).normalize('NFC').toLowerCase().split(/[\s,.\-–]+/).forEach((word) => {
    if (REPEATS.has(word)) {
      repeat = REPEATS.get(word);
      return;
    }
    const digits = WORD_TO_DIGIT.get(word) ?? word.replace(/\D/g, '');
    if (digits) out += digits[0].repeat(repeat) + digits.slice(1);
    repeat = 1;
  });
  return out;
}

/** A 10-digit Indian mobile number, or null. */
export function toMobile(digits) {
  let d = digits;
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const REFUSALS = /^(?:no|nope|skip|later|not now)\b|don'?t want|won'?t|ಬೇಡ|ಕೊಡಲ್ಲ|ಹೇಳಲ್ಲ|नहीं|மாட்டேன்|வேண்டாம்|இல்லை/i;
export const isRefusal = (heard) => REFUSALS.test(heard.trim());

/** Only "no" or "skip" by itself. "No, it is City College" is an answer. */
export const isPlainRefusal = (heard) => isRefusal(heard) && heard.trim().split(/\s+/).length <= 2;

// A question of the visitor's own, in the middle of ours
const QUESTIONS = /\?|^(?:what|how|why|when|where|which|who|can (?:you|i|we)|do you|does|is (?:it|there|this)|are you|will|tell me|explain)\b|\b(?:price|pricing|cost|how much)\b|ಬೆಲೆ|ಎಷ್ಟು|ಹೇಗೆ|ಏನು|ಯಾಕೆ|कीमत|कितन|कैसे|क्या|क्यों|விலை|எவ்வளவு|எப்படி|(?:^|\s)(?:என்ன|ஏன்)(?=\s|$)/i;
export const isQuestion = (heard) => QUESTIONS.test(heard.trim());

// Common questions with recorded answers, so they are answered at once
const PRICE = /\b(?:price|prices|pricing|cost|costs|charges?|how much)\b|ಬೆಲೆ|ದರ|ಪ್ರೈಸ್|ಖರ್ಚು|कीमत|दाम|प्राइस|खर्च|कितने का|விலை|பிரைஸ்|செலவு/i;
const DEMO = /\bdemo\b|\btrial\b|ಡೆಮೊ|ಡೆಮೋ|डेमो|டெமோ/i;
const MODULES = /\bmodules?\b|\bfeatures?\b|what (?:is|does) (?:edu\s?crop|this app)|ಮಾಡ್ಯೂಲ್|ಫೀಚರ್|मॉड्यूल|फीचर|மாட்யூல்|ஃபீச்சர்|தொகுதி/i;

/** "400 students" to 400; 0 if there is no number. */
export const studentCount = (heard) => Number(toAsciiDigits(heard || '').replace(/,/g, '').match(/\d+/)?.[0]) || 0;

/** No school is this small: the browser probably heard "4" for "400". */
export const isUnlikelyCount = (count) => count > 0 && count < 20;

/** The browser's guesses, best first: skip a "4 students" when "400 students" is also there. */
export function pickStudents(guesses) {
  if (!isUnlikelyCount(studentCount(guesses[0]))) return guesses[0];
  return guesses.find((guess) => studentCount(guess) && !isUnlikelyCount(studentCount(guess))) || guesses[0];
}

// Rupees per student per year for all four modules, by school size. Each rate has a
// recorded line, "price<rate>". Keep in step with TIERS in PriceQuoteModal.jsx.
const PRICE_TIERS = [[500, 180], [1000, 150], [1500, 110], [2000, 100], [2500, 90], [3000, 85], [Infinity, 80]];

/** The recorded line that answers this question, or null if the AI should. */
export function commonAnswer(heard, students) {
  if (PRICE.test(heard)) {
    const count = studentCount(students);
    if (!count || isUnlikelyCount(count)) return 'price';
    return `price${PRICE_TIERS.find(([max]) => count <= max)[1]}`;
  }
  if (DEMO.test(heard)) return 'demo';
  // A longer question is about one module in particular
  return MODULES.test(heard) && heard.trim().split(/\s+/).length <= 8 ? 'modules' : null;
}

const NAME_FILLER = [
  /^(?:(?:hi|hello|yes|yeah|okay|ok|sir|madam)[\s,.]+)*(?:my name is|my name's|the name is|this is|myself|i am|i'm|it's|it is)\s+/i,
  /^(?:ನಾನು\s+|ನನ್ನ\s+)?ಹೆಸರು\s+/, /^ನಾನು\s+/,
  /^(?:मेरा\s+)?नाम\s+/, /^मैं\s+/, /\s+(?:है|हूँ|हूं)[।.]?$/,
  /^(?:என்\s+|என்னுடைய\s+)?பெயர்\s+/, /^நான்\s+/,
];

const SCHOOL_FILLER = [
  /^(?:(?:hi|hello|yes|yeah|okay|ok|no|sir|madam)[\s,.]+)+/i,
  /^(?:it is|it's|its|this is|that is|we are|i am|i'm)\s+/i,
  /^(?:(?:the|my|our|your)\s+)?name\s+of\s+(?:the|my|our|your)\s+(?:school|college|institution)(?:\s+is\b)?\s*/i,
  /^(?:the|my|our)\s+(?:school|college|institution)(?:'s)?(?:\s+name)?(?:\s+is\b)?\s*/i,
  /^(?:(?:school|college)\s+)?name\s+is\s+/i,
  /^from\s+/i,
  /^(?:ನನ್ನ|ನಮ್ಮ)\s+(?:ಶಾಲೆ|ಕಾಲೇಜ|ಸ್ಕೂಲ)\S*\s*(?:ಹೆಸರು\s*)?/,
  /^(?:मेरे|मेरा|हमारे|हमारा)\s+(?:स्कूल|कॉलेज|विद्यालय)\s*(?:का\s+नाम\s*)?/,
  /\s+(?:है|हैं)[।.]?$/,
  /^(?:என்\S*|எங்கள்|எங்க)\s+(?:பள்ளி|கல்லூரி|ஸ்கூல்|காலேஜ்)\S*\s*(?:பெயர்\s*|பேர்\s*)?/,
];

/** "Our college name is City College" to "City College"; "" if they only got that far. */
export const cleanSchool = (heard) => SCHOOL_FILLER.reduce((text, filler) => text.replace(filler, ''), heard.trim())
  .replace(/[.।]+$/, '').trim();

const words = (text) => text.toLowerCase().normalize('NFC').split(/[\s,.?!।]+/).filter(Boolean);

/** True if the microphone only caught the agent's own question (or the visitor repeated it). */
export function isEcho(heard, question) {
  const asked = new Set(words(question));
  return words(heard).every((word) => asked.has(word));
}

/**
 * Join what the browser heard. Some phones repeat the whole phrase in every result,
 * so a result that continues the text so far replaces it instead of being added.
 */
export function joinTranscripts(parts) {
  return parts.reduce((text, part) => {
    const next = part.trim();
    if (!next) return text;
    return next.toLowerCase().startsWith(text.toLowerCase()) ? next : `${text} ${next}`;
  }, '').trim();
}

/** "My name is Ravi" to "Ravi". */
export function cleanName(heard) {
  const name = NAME_FILLER.reduce((text, filler) => text.replace(filler, ''), heard.trim()).replace(/[.।]+$/, '').trim();
  return name || heard.trim();
}
