import {
  Mic,
  Calendar,
  CheckCircle2,
  CreditCard,
  Megaphone,
  BookOpen,
  Users,
} from 'lucide-react';
import './VoiceBuddySection.css';

const BUDDIES = [
  {
    id: 'eddy',
    name: 'Eddy',
    species: 'Owl',
    role: 'Absent Alerts',
    icon: Calendar,
    image: '/assets/voice-bots/eddy-owl.svg',
    arrowPath: 'M 10 4 C 14 24, 28 32, 46 30 M 39 24 L 47 30 L 40 36',
    arrowBox: '0 0 54 40',
  },
  {
    id: 'kitty',
    name: 'Kitty',
    species: 'Kitten',
    role: 'Mark Attendance',
    icon: CheckCircle2,
    image: '/assets/voice-bots/kitty-kitten.svg',
    arrowPath: 'M 44 4 C 40 24, 26 32, 8 30 M 15 24 L 7 30 L 14 36',
    arrowBox: '0 0 54 40',
  },
  {
    id: 'buddy',
    name: 'Buddy',
    species: 'Puppy',
    role: 'Fee Reminders',
    icon: CreditCard,
    image: '/assets/voice-bots/buddy-puppy.svg',
    arrowPath: 'M 4 26 C 18 24, 32 14, 40 6 M 32 5 L 41 5 L 39 14',
    arrowBox: '0 0 46 32',
  },
  {
    id: 'bunny',
    name: 'Bunny',
    species: 'Rabbit',
    role: 'Announcements',
    icon: Megaphone,
    image: '/assets/voice-bots/bunny-rabbit.svg',
    arrowPath: 'M 14 34 C 16 20, 20 10, 26 5 M 19 8 L 27 4 L 29 12',
    arrowBox: '0 0 42 38',
  },
  {
    id: 'teddy',
    name: 'Teddy',
    species: 'Bear',
    role: 'Homework Status',
    icon: BookOpen,
    image: '/assets/voice-bots/teddy-bear.svg',
    arrowPath: 'M 28 34 C 26 20, 22 10, 16 5 M 13 12 L 15 4 L 23 8',
    arrowBox: '0 0 42 38',
  },
  {
    id: 'pandu',
    name: 'Pandu',
    species: 'Panda',
    role: 'Teacher Check-in',
    icon: Users,
    image: '/assets/voice-bots/pandu-panda.svg',
    arrowPath: 'M 42 26 C 28 24, 14 14, 6 6 M 7 14 L 5 5 L 14 5',
    arrowBox: '0 0 46 32',
  },
];

const VoiceBuddySection = () => {
  return (
    <section
      className="vbm-section"
      id="voice-buddy"
      aria-labelledby="vbm-title"
    >
      {/* Subtle Decorative Silk Curves */}
      <svg className="vbm-bg-wave vbm-bg-wave-left" viewBox="0 0 420 220" fill="none" aria-hidden="true">
        <path d="M-20 180 C 80 120, 180 210, 290 130 C 350 85, 390 100, 420 80" stroke="#c7d2fe" strokeWidth="1.4" strokeOpacity="0.6" />
        <path d="M-20 192 C 90 130, 190 220, 300 140 C 360 95, 395 110, 420 92" stroke="#a5b4fc" strokeWidth="1.2" strokeOpacity="0.45" />
        <path d="M-20 204 C 100 140, 200 230, 310 150 C 370 105, 400 120, 420 104" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.3" />
      </svg>

      <svg className="vbm-bg-wave vbm-bg-wave-right" viewBox="0 0 360 220" fill="none" aria-hidden="true">
        <path d="M0 140 C 90 70, 190 160, 300 60 C 330 35, 350 30, 370 25" stroke="#c7d2fe" strokeWidth="1.4" strokeOpacity="0.55" />
        <path d="M0 154 C 95 82, 195 172, 305 72 C 335 47, 355 42, 370 38" stroke="#a5b4fc" strokeWidth="1.2" strokeOpacity="0.4" />
        <path d="M0 168 C 100 94, 200 184, 310 84 C 340 59, 358 54, 370 50" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.28" />
      </svg>

      <div className="vbm-container">
        <div className="vbm-grid">
          {/* Left Column: Editorial Copy */}
          <div className="vbm-left">
            <div className="vbm-eyebrow">
              <span className="vbm-eyebrow-bars" aria-hidden="true">
                <i /><i /><i /><i /><i />
              </span>
              <span>VOICE BUDDY</span>
            </div>

            <h2 className="vbm-title" id="vbm-title">
              Meet Your
              <br />
              <span className="vbm-title-grad">Voice Buddies</span>
            </h2>

            <p className="vbm-desc">
              A friendly team of <strong>6 AI voice helpers</strong> that greet families by time of
              day, speak in each parent&apos;s preferred language, and can be turned on or off
              anytime in Notifications.
            </p>
            <p className="vbm-desc vbm-desc-secondary">
              Speaks <strong>parent reminders</strong> (absent alerts as soon as attendance is
              saved, fees, announcements, homework Not Done / Re-work) and{' '}
              <strong>teacher reminders</strong> (check-in &amp; attendance on time), keeping every
              family and classroom updated automatically.
            </p>
          </div>

          {/* Right Column: 3D Cylindrical Podiums + 6 Mascots + Labels & Curved Arrows */}
          <div className="vbm-stage">
            {/* Glowing Microphone Hub behind Eddy & Kitty */}
            <div className="vbm-mic-hub" aria-hidden="true">
              <span className="vbm-mic-ring vbm-mic-ring-4" />
              <span className="vbm-mic-ring vbm-mic-ring-3" />
              <span className="vbm-mic-ring vbm-mic-ring-2" />
              <span className="vbm-mic-ring vbm-mic-ring-1" />
              <div className="vbm-mic-orb">
                <Mic size={26} strokeWidth={2.2} />
              </div>
            </div>

            {/* Layered 3D Cylindrical Pedestals */}
            <div className="vbm-podiums" aria-hidden="true">
              <div className="vbm-cylinder vbm-cyl-back">
                <div className="vbm-cyl-top" />
              </div>
              <div className="vbm-cylinder vbm-cyl-left">
                <div className="vbm-cyl-top" />
              </div>
              <div className="vbm-cylinder vbm-cyl-right">
                <div className="vbm-cyl-top" />
              </div>
              <div className="vbm-cylinder vbm-cyl-front">
                <div className="vbm-cyl-top" />
              </div>
            </div>

            {/* 6 Mascots + Floating Pills + Curved Directional Arrows */}
            {BUDDIES.map((buddy) => {
              const Icon = buddy.icon;
              return (
                <div key={buddy.id} className={`vbm-buddy-slot vbm-slot-${buddy.id}`}>
                  <div className="vbm-buddy-hit">
                    <img
                      src={buddy.image}
                      alt={`${buddy.name} the ${buddy.species}`}
                      className="vbm-buddy-img"
                    />
                    <span className="vbm-contact-shadow" aria-hidden="true" />
                  </div>

                  <div className="vbm-callout-wrap">
                    <div className="vbm-callout">
                      <span className="vbm-callout-name">{buddy.name}</span>
                      <span className="vbm-callout-pill">
                        <Icon size={14} className="vbm-callout-icon" aria-hidden="true" />
                        <span>{buddy.role}</span>
                      </span>
                    </div>
                    <svg
                      className="vbm-arrow"
                      viewBox={buddy.arrowBox}
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d={buddy.arrowPath}
                        stroke="#101A3A"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoiceBuddySection;
