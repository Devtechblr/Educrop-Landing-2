import LINES from './voiceLines.json';

/**
 * Words the voice agent shows and speaks, per language.
 * What the agent says is in voiceLines.json, recorded as public/assets/voice/<language>/<line>.mp3
 * by chatbot-service/record_voice_lines.py. Record again after changing a line.
 */
/**
 * Opens EduCrop's WhatsApp chat with `text` ready to send. WhatsApp has no link that
 * starts a call to an ordinary number, so visitors tap its call icon from the chat.
 */
export const whatsappLink = (text) => `https://wa.me/917337840612?text=${encodeURIComponent(text)}`;

export const LANGUAGES = [
  {
    id: 'en',
    label: 'English',
    speech: 'en-IN',
    lines: LINES.en,
    roles: { owner: 'School owner', principal: 'Principal', teacher: 'Teacher', parent: 'Parent' },
    typePhone: 'Or type your number',
    status: { connecting: 'Connecting…', listening: 'Listening… speak now', thinking: 'One moment…', speaking: 'Speaking…', paused: 'Tap the microphone to speak' },
    interrupt: 'Tap to interrupt',
    end: 'End',
  },
  {
    id: 'kn',
    label: 'ಕನ್ನಡ',
    speech: 'kn-IN',
    lines: LINES.kn,
    roles: { owner: 'ಶಾಲೆಯ ಮಾಲೀಕರು', principal: 'ಪ್ರಿನ್ಸಿಪಾಲ್', teacher: 'ಶಿಕ್ಷಕರು', parent: 'ಪೋಷಕರು' },
    typePhone: 'ಅಥವಾ ನಂಬರ್ ಟೈಪ್ ಮಾಡಿ',
    status: { connecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…', listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ… ಮಾತನಾಡಿ', thinking: 'ಒಂದು ಕ್ಷಣ…', speaking: 'ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ…', paused: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ' },
    interrupt: 'ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
    end: 'ಮುಗಿಸಿ',
  },
  {
    id: 'hi',
    label: 'हिन्दी',
    speech: 'hi-IN',
    lines: LINES.hi,
    roles: { owner: 'स्कूल मालिक', principal: 'प्रिंसिपल', teacher: 'शिक्षक', parent: 'अभिभावक' },
    typePhone: 'या नंबर टाइप करें',
    status: { connecting: 'कनेक्ट हो रहा है…', listening: 'सुन रही हूँ… बोलिए', thinking: 'एक पल…', speaking: 'बोल रही हूँ…', paused: 'बोलने के लिए माइक दबाएँ' },
    interrupt: 'रोकने के लिए दबाएँ',
    end: 'समाप्त',
  },
  {
    id: 'ta',
    label: 'தமிழ்',
    speech: 'ta-IN',
    lines: LINES.ta,
    roles: { owner: 'பள்ளி உரிமையாளர்', principal: 'பிரின்சிபால்', teacher: 'ஆசிரியர்', parent: 'பெற்றோர்' },
    typePhone: 'அல்லது எண்ணை டைப் செய்யுங்கள்',
    status: { connecting: 'இணைக்கிறது…', listening: 'கேட்கிறேன்… பேசுங்கள்', thinking: 'ஒரு நொடி…', speaking: 'பேசுகிறேன்…', paused: 'பேச மைக்கை அழுத்தவும்' },
    interrupt: 'நிறுத்த அழுத்தவும்',
    end: 'முடி',
  },
];

export const getLanguage = (id) => LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
