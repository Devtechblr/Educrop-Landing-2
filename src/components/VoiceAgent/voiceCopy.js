/**
 * Words the voice agent shows and speaks, per language.
 * `greeting` must match the recorded clip in public/assets/voice/greeting-<id>.wav.
 */
export const PHONE = { display: '+91 73378 40612', href: 'tel:+917337840612' };

export const LANGUAGES = [
  {
    id: 'en',
    label: 'English',
    speech: 'en-IN',
    greeting: "Hello! Welcome to EduCrop. I'm an AI voice assistant. How can I help you today?",
    trouble: "Sorry, I couldn't get an answer just now. Please try again, or ask for a call back.",
    status: { connecting: 'Connecting…', listening: 'Listening… speak now', thinking: 'One moment…', speaking: 'Speaking…', paused: 'Tap the microphone to speak' },
    interrupt: 'Tap to interrupt',
    end: 'End',
  },
  {
    id: 'kn',
    label: 'ಕನ್ನಡ',
    speech: 'kn-IN',
    greeting: 'ನಮಸ್ಕಾರ! ಎಜುಕ್ರಾಪ್‌ಗೆ ಸ್ವಾಗತ. ನಾನು ಎಐ ಧ್ವನಿ ಸಹಾಯಕಿ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
    trouble: 'ಕ್ಷಮಿಸಿ, ಈಗ ಉತ್ತರ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    status: { connecting: 'ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ…', listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ… ಮಾತನಾಡಿ', thinking: 'ಒಂದು ಕ್ಷಣ…', speaking: 'ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ…', paused: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ' },
    interrupt: 'ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
    end: 'ಮುಗಿಸಿ',
  },
  {
    id: 'hi',
    label: 'हिन्दी',
    speech: 'hi-IN',
    greeting: 'नमस्ते! एजुक्रॉप में आपका स्वागत है। मैं एक एआई वॉइस असिस्टेंट हूँ। मैं आपकी कैसे मदद कर सकती हूँ?',
    trouble: 'माफ़ कीजिए, अभी जवाब नहीं मिल पाया। कृपया फिर से कोशिश करें।',
    status: { connecting: 'कनेक्ट हो रहा है…', listening: 'सुन रही हूँ… बोलिए', thinking: 'एक पल…', speaking: 'बोल रही हूँ…', paused: 'बोलने के लिए माइक दबाएँ' },
    interrupt: 'रोकने के लिए दबाएँ',
    end: 'समाप्त',
  },
  {
    id: 'ta',
    label: 'தமிழ்',
    speech: 'ta-IN',
    greeting: 'வணக்கம்! எஜுகிராப்பிற்கு வரவேற்கிறோம். நான் ஒரு ஏஐ குரல் உதவியாளர். நான் உங்களுக்கு எப்படி உதவட்டும்?',
    trouble: 'மன்னிக்கவும், இப்போது பதில் கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.',
    status: { connecting: 'இணைக்கிறது…', listening: 'கேட்கிறேன்… பேசுங்கள்', thinking: 'ஒரு நொடி…', speaking: 'பேசுகிறேன்…', paused: 'பேச மைக்கை அழுத்தவும்' },
    interrupt: 'நிறுத்த அழுத்தவும்',
    end: 'முடி',
  },
];

export const getLanguage = (id) => LANGUAGES.find((l) => l.id === id) || LANGUAGES[0];
