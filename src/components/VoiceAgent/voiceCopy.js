/**
 * Words the voice agent shows and speaks, per language.
 * When the visitor stays silent, the agent says each of `nudges` (or, once they have
 * talked, `stillThere`), then `waiting`, and stops listening until they tap the microphone.
 * Nudge ids match AGENT_LINES in chatbot-service/app/prompts.py.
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
    greeting: "Hello! Welcome to EduCrop. I'm an AI voice assistant. May I know your name?",
    nudges: [
      { id: 'name', text: 'Are you there? May I know your name?' },
    ],
    stillThere: "Are you still there? Please take your time, I'm listening.",
    waiting: 'No problem, take your time. Tap the microphone whenever you want to talk.',
    trouble: "Sorry, I couldn't get an answer just now. Please try again, or message us on WhatsApp.",
    status: { connecting: 'Connecting…', listening: 'Listening… speak now', thinking: 'One moment…', speaking: 'Speaking…', paused: 'Tap the microphone to speak' },
    interrupt: 'Tap to interrupt',
    end: 'End',
  },
  {
    id: 'kn',
    label: 'ಕನ್ನಡ',
    speech: 'kn-IN',
    greeting: 'ನಮಸ್ಕಾರ! ಎಜುಕ್ರಾಪ್‌ಗೆ ಸ್ವಾಗತ. ನಾನು ಎಐ ಧ್ವನಿ ಸಹಾಯಕಿ. ನಿಮ್ಮ ಹೆಸರೇನು?',
    nudges: [
      { id: 'name', text: 'ನೀವು ಇದ್ದೀರಾ? ನಿಮ್ಮ ಹೆಸರೇನು?' },
    ],
    stillThere: 'ನೀವು ಇದ್ದೀರಾ? ನಿಧಾನವಾಗಿ ಹೇಳಿ, ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ.',
    waiting: 'ಪರವಾಗಿಲ್ಲ, ಸಮಯ ತೆಗೆದುಕೊಳ್ಳಿ. ಮಾತನಾಡಬೇಕೆಂದಾಗ ಮೈಕ್ ಒತ್ತಿ.',
    trouble: 'ಕ್ಷಮಿಸಿ, ಈಗ ಉತ್ತರ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    status: { connecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…', listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ… ಮಾತನಾಡಿ', thinking: 'ಒಂದು ಕ್ಷಣ…', speaking: 'ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ…', paused: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ' },
    interrupt: 'ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
    end: 'ಮುಗಿಸಿ',
  },
  {
    id: 'hi',
    label: 'हिन्दी',
    speech: 'hi-IN',
    greeting: 'नमस्ते! एजुक्रॉप में आपका स्वागत है। मैं एक एआई वॉइस असिस्टेंट हूँ। आपका नाम क्या है?',
    nudges: [
      { id: 'name', text: 'क्या आप वहाँ हैं? आपका नाम क्या है?' },
    ],
    stillThere: 'क्या आप वहाँ हैं? आराम से बताइए, मैं सुन रही हूँ।',
    waiting: 'कोई बात नहीं, आराम से। जब भी बात करनी हो, माइक दबाइए।',
    trouble: 'माफ़ कीजिए, अभी जवाब नहीं मिल पाया। कृपया फिर से कोशिश करें।',
    status: { connecting: 'कनेक्ट हो रहा है…', listening: 'सुन रही हूँ… बोलिए', thinking: 'एक पल…', speaking: 'बोल रही हूँ…', paused: 'बोलने के लिए माइक दबाएँ' },
    interrupt: 'रोकने के लिए दबाएँ',
    end: 'समाप्त',
  },
  {
    id: 'ta',
    label: 'தமிழ்',
    speech: 'ta-IN',
    greeting: 'வணக்கம்! எஜுகிராப்பிற்கு வரவேற்கிறோம். நான் ஒரு ஏஐ குரல் உதவியாளர். உங்கள் பெயர் என்ன?',
    nudges: [
      { id: 'name', text: 'இருக்கிறீர்களா? உங்கள் பெயர் என்ன?' },
    ],
    stillThere: 'இருக்கிறீர்களா? மெதுவாகச் சொல்லுங்கள், கேட்டுக்கொண்டிருக்கிறேன்.',
    waiting: 'பரவாயில்லை, மெதுவாக யோசியுங்கள். பேச வேண்டும் என்றால் மைக்கை அழுத்தவும்.',
    trouble: 'மன்னிக்கவும், இப்போது பதில் கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    status: { connecting: 'இணைக்கிறது…', listening: 'கேட்கிறேன்… பேசுங்கள்', thinking: 'ஒரு நொடி…', speaking: 'பேசுகிறேன்…', paused: 'பேச மைக்கை அழுத்தவும்' },
    interrupt: 'நிறுத்த அழுத்தவும்',
    end: 'முடி',
  },
];

export const getLanguage = (id) => LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
