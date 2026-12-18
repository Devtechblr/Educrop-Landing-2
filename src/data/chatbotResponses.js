// ───────────────────────────────────────────────
//  EduBot conversation data
//  - The opening question ("who are you?") and the starter questions for each
//    kind of visitor are answered here, instantly, without calling the server.
//  - getResponse() is the backup answer engine, used only when the chatbot
//    server cannot be reached. Keep its facts in line with the website and
//    chatbot-service/knowledge/knowledge.md.
// ───────────────────────────────────────────────

export const CONTACT = {
  phone: '+91 73378 40612',
  email: 'info@educrop.com',
};

/* Who the visitor is. `id` is sent to the server as `visitor_role`. */
export const ROLES = [
  {
    id: 'school_leader',
    label: 'School owner / Principal',
    flow: 'lead', // goes through the 6 guided questions (ChatBot/leadFlow.js)
    reply: "I'm a school owner or principal",
    intro:
      "Great, thanks! EduCrop runs academics, fees, transport and visitor safety for your school in **one app**, and most schools go live in about **7 days**.\n\nWhat would you like to know?",
    questions: [
      'How much does EduCrop cost?',
      'What modules does EduCrop have?',
      'How long does it take to go live?',
      'Is our school data secure?',
    ],
  },
  {
    id: 'school_admin',
    label: 'School admin / Office staff',
    flow: 'lead',
    reply: "I work in the school office",
    intro:
      "Nice to meet you! EduCrop takes care of the daily office work: **fee receipts, attendance, transport and gate passes**, all from one dashboard.\n\nWhat can I help you with?",
    questions: [
      'How does fee collection work?',
      'Can we import student records from Excel?',
      'How does the visitor gate pass work?',
      'Do you train our staff?',
    ],
  },
  {
    id: 'teacher',
    label: 'Teacher',
    reply: "I'm a teacher",
    intro:
      "Hello! With the EduCrop teacher app you can take **attendance, share assignments, enter marks and send announcements** in a few taps.\n\nWhat would you like to know?",
    questions: [
      'How do I mark attendance?',
      'How do I upload assignments?',
      'How do I enter exam marks?',
      'How do I send an announcement to my class?',
    ],
  },
  {
    id: 'parent',
    label: 'Parent',
    reply: "I'm a parent",
    intro:
      "Welcome! The EduCrop parent app shows your child's **attendance, homework, results, fees and school bus** in one place.\n\nHow can I help you today?",
    questions: [
      'How do I register on the parent app?',
      'How do I pay school fees in the app?',
      "How do I apply for my child's leave?",
      'My mobile number is not recognised',
    ],
  },
  {
    id: 'exploring',
    label: 'Just exploring',
    reply: 'Just exploring',
    intro:
      "No problem! **EduCrop** is an all-in-one school management app for principals, office staff, teachers and parents.\n\nHere are a few things people often ask:",
    questions: [
      'What is EduCrop?',
      'What modules does EduCrop have?',
      'How much does EduCrop cost?',
      'Get a price for my school',
    ],
  },
];

export const ROLE_PROMPT_LABEL = 'Choose one:';
export const QUESTIONS_LABEL = 'Popular questions:';

export function findRoleByLabel(label) {
  return ROLES.find((r) => r.label === label) || null;
}

/* First message: greet, then ask who the visitor is. */
export function createWelcomeMessage() {
  return {
    id: 'welcome',
    role: 'bot',
    text: "Hi there! 👋 I'm **EduBot** from EduCrop. **How can we help you today?**\n\nFirst, tell me who you are:",
    suggestions: ROLES.map((r) => r.label),
    suggestionsLabel: ROLE_PROMPT_LABEL,
    timestamp: new Date(),
  };
}

/* Bot reply after the visitor picks who they are. */
export function createRoleIntroMessage(role) {
  return {
    id: `role-${role.id}-${Date.now()}`,
    role: 'bot',
    text: role.intro,
    suggestions: role.questions,
    suggestionsLabel: QUESTIONS_LABEL,
    timestamp: new Date(),
  };
}

// ───────────────────────────────────────────────
//  Backup answers (used only when the server is unreachable)
// ───────────────────────────────────────────────
const KB = [
  {
    keywords: ['price', 'pricing', 'cost', 'how much', 'charges', 'charge', 'rate', 'quotation', 'quote', 'plan'],
    response: `EduCrop is priced **per student, per year**, and bigger schools pay less per student. For all 4 modules:
- Up to 200 students: **₹250**
- 201 to 500: **₹220**
- 501 to 1,000: **₹150**
- 1,000+: **₹130**

GST is extra and the minimum is ₹15,000 a year. Tap **Get price** on the website for an instant estimate; your written quotation is final.`,
  },
  {
    keywords: ['register', 'sign up', 'signup', 'create account', 'download the app', 'install'],
    response: `To register on the EduCrop parent app:
1. Scan the QR code your school gave you and open the app.
2. On the login screen, tap **Register here**.
3. Choose **As a Parent** and enter the mobile number you gave the school, your email and a new password.
4. Enter the code sent to your email, and you're in!`,
  },
  {
    keywords: ['not recognised', 'not recognized', 'number not', 'mobile number', 'phone number wrong'],
    response: `Your mobile number must match **exactly** the number you gave the school at admission. Please ask your school office to update it in their records, then try registering again.`,
  },
  {
    keywords: ['pay fee', 'pay fees', 'fee payment', 'pay school', 'upi', 'pay online', 'fee collection', 'receipt'],
    response: `With **RMS**, the school sets up fee structures and dues; parents see them in the app under **Fee Management** and pay by card, UPI or net banking. Receipts are generated instantly, and the office can track who has paid.`,
  },
  {
    keywords: ['leave'],
    response: `Parents can open **Attendance → Apply for Leave**, choose the dates and add a reason. The class teacher then approves or rejects the request in the app.`,
  },
  {
    keywords: ['attendance'],
    response: `Teachers open **My Classes**, pick the class and tap **Mark Attendance**, then mark each student present, absent or on leave. Parents see it in their app straight away.`,
  },
  {
    keywords: ['assignment', 'homework', 'study material'],
    response: `In the teacher app, go to **Assignments** to upload PDFs, documents or links. Students and parents get a notification as soon as it is posted.`,
  },
  {
    keywords: ['marks', 'grade', 'result', 'report card', 'exam'],
    response: `Teachers enter marks under **Results & Examinations**; EduCrop works out grades and creates digital report cards. Parents can view and download them from **Academic Profile → Results**.`,
  },
  {
    keywords: ['announcement', 'notice', 'circular'],
    response: `Teachers and admins can send updates from **Announcements**. They reach students' and parents' apps instantly.`,
  },
  {
    keywords: ['module', 'feature', 'features', 'ams', 'rms', 'tms', 'vms', 'what does it do'],
    response: `EduCrop has four modules in one app:
- **AMS (Academics):** attendance, homework, exams and report cards
- **RMS (Fees):** fee receipts, dues and salary slips
- **TMS (Transport):** live bus tracking, routes and alerts
- **VMS (Visitors):** digital gate passes and visitor logs`,
  },
  {
    keywords: ['demo', 'trial', 'try', 'get started', 'book'],
    response: `You can book a **free demo** from the Contact page, or message us on WhatsApp at **${CONTACT.phone}**. We'll show EduCrop with your school's needs in mind.`,
  },
  {
    keywords: ['go live', 'implementation', 'onboard', 'setup', 'set up', 'how long', 'training', 'train'],
    response: `Most schools go live in about **7 days**. Our team moves your existing data, sets up classes and fees, and trains your staff.`,
  },
  {
    keywords: ['excel', 'import', 'migrate', 'existing data'],
    response: `Yes. Our team can bring in your existing student records from Excel or your old system during setup, so you don't have to type them again.`,
  },
  {
    keywords: ['gate pass', 'visitor', 'security', 'gate'],
    response: `With **VMS**, the security desk checks visitors in digitally and issues gate passes. Every entry and exit is logged, replacing paper registers.`,
  },
  {
    keywords: ['bus', 'transport', 'tracking', 'route', 'driver'],
    response: `With **TMS**, parents can see live school bus details and get alerts for arrivals and delays, while the school plans routes and manages drivers.`,
  },
  {
    keywords: ['secure', 'safe', 'privacy', 'data'],
    response: `School data is encrypted, stored on trusted cloud servers and handled strictly under the school's agreement with us. Your school stays the owner of its data.`,
  },
  {
    keywords: ['tutorial', 'video', 'guide', 'how to use', 'docs', 'documentation'],
    response: `You can watch short step-by-step videos on our **Tutorials** page, with learning paths for parents, teachers and school admins.`,
  },
  {
    keywords: ['iphone', 'ios', 'android', 'mobile app', 'app store', 'play store'],
    response: `EduCrop works on Android, iPhone and computers. Android users can get it from Google Play; on iPhone, open the app in Safari and tap **Share → Add to Home Screen**.`,
  },
  {
    keywords: ['contact', 'support', 'help', 'call', 'email', 'whatsapp', 'phone', 'talk'],
    response: `You can reach the EduCrop team on WhatsApp or phone at **${CONTACT.phone}**, or email **${CONTACT.email}**. You can also use the form on our Contact page.`,
  },
  {
    keywords: ['what is educrop', 'about educrop', 'educrop?', 'tell me about', 'who are you', 'what is this'],
    response: `**EduCrop** is an all-in-one school management app by Dev Creations & Solutions, Bengaluru. It connects principals, office staff, teachers and parents for academics, fees, transport and visitor safety.`,
  },
];

const FALLBACK = `I'm having trouble reaching my full answers right now. You can ask me about **pricing, modules, the parent app or booking a demo**, or contact the EduCrop team on WhatsApp at **${CONTACT.phone}**.`;

export function getResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim();

  if (/^(hi|hello|hey|hii+|good (morning|afternoon|evening)|namaste)\b/.test(msg)) {
    return `Hello! 😊 How can I help you today? You can ask me about **pricing, modules, the parent app or booking a demo**.`;
  }
  if (/\b(thanks?|thank you|thx|ty)\b/.test(msg)) {
    return `You're welcome! Is there anything else I can help you with?`;
  }
  if (/\b(bye|goodbye|see you)\b/.test(msg)) {
    return `Goodbye! Feel free to come back any time you have a question about EduCrop.`;
  }

  for (const entry of KB) {
    if (entry.keywords.some((k) => msg.includes(k))) {
      return entry.response;
    }
  }
  return FALLBACK;
}

export const FALLBACK_SUGGESTIONS = [
  'How much does EduCrop cost?',
  'What modules does EduCrop have?',
  'How do I book a free demo?',
];
