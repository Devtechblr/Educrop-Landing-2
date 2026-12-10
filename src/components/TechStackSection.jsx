import React from 'react';
import './TechStackSection.css';

// Brand icon imports
import gitIconImg from '../assets/images/git-icon.png';
import githubIconImg from '../assets/images/github.png';
import reactIconImg from '../assets/images/react.png';
import viteIconImg from '../assets/images/vite.png';
import nodejsIconImg from '../assets/images/nodejs.png';
import expressIconImg from '../assets/images/express.png';
import reduxIconImg from '../assets/images/redux.png';
import mysqlIconImg from '../assets/images/mysql.png';
import firebaseIconImg from '../assets/images/firebase.png';
import dockerIconImg from '../assets/images/docker.png';
import netlifyIconImg from '../assets/images/netlify.png';
import sqlIconImg from '../assets/images/sql.png';
import mongodbIconImg from '../assets/images/mongodb.png';
import awsIconImg from '../assets/images/aws.png';
import figmaIconImg from '../assets/images/figma.png';
import postgresqlIconImg from '../assets/images/postgresql.png';
import nodemailerIconImg from '../assets/images/nodemailer.png';
import pythonIconImg from '../assets/images/python.png';
import javascriptIconImg from '../assets/images/javascript.png';

// Crisp SVG & PNG brand icons
const Icons = {
  react: <img src={reactIconImg} alt="React" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  redux: <img src={reduxIconImg} alt="Redux" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  vite: <img src={viteIconImg} alt="Vite" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  nodejs: <img src={nodejsIconImg} alt="Node.js" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  express: <img src={expressIconImg} alt="Express.js" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.15)' }} />,
  git: <img src={gitIconImg} alt="Git" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.05)' }} />,
  github: <img src={githubIconImg} alt="GitHub" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  mysql: <img src={mysqlIconImg} alt="MySQL" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.2)' }} />,
  firebase: <img src={firebaseIconImg} alt="Firebase" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  docker: <img src={dockerIconImg} alt="Docker" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.08)' }} />,
  netlify: <img src={netlifyIconImg} alt="Netlify" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.15)' }} />,
  sql: <img src={sqlIconImg} alt="SQL" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.1)' }} />,
  mongodb: <img src={mongodbIconImg} alt="MongoDB" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.1)' }} />,
  aws: <img src={awsIconImg} alt="AWS" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.12)' }} />,
  figma: <img src={figmaIconImg} alt="Figma" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.05)' }} />,
  postgresql: <img src={postgresqlIconImg} alt="PostgreSQL" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.1)' }} />,
  easebuzz: (
    <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon" style={{ width: '48px', height: '40px' }}>
      <title>Easebuzz</title>
      <rect x="24" y="6" width="62" height="15" rx="3.5" transform="skewX(-36)" fill="#3b82f6" />
      <rect x="15" y="32" width="62" height="15" rx="3.5" transform="skewX(-36)" fill="#34d399" />
      <rect x="6" y="58" width="62" height="15" rx="3.5" transform="skewX(-36)" fill="#6366f1" />
    </svg>
  ),
  nodemailer: <img src={nodemailerIconImg} alt="Nodemailer" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.1)' }} />,

  tidb: (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <title>TiDB</title>
      <path d="M12 0 1.609 6.001v11.998L11.999 24l10.393 -6.001V6.001ZM8.535 17.999v-7.998L5.07 12V8L12 4l3.462 2 -3.464 2.001v12Zm6.93 0v-7.997l3.464 -2v7.997z" fill="#ff1700" strokeWidth="1" />
    </svg>
  ),
  razorpay: (
    <svg viewBox="0 0 286 326" fill="none" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <path fill="#3395FF" d="m122.63 105.7-15.75 57.97 90.15-58.3-58.96 219.98 59.88.05L285.05.48" />
      <path fill="#072654" d="M25.6 232.92.8 325.4h122.73l50.22-188.13L25.6 232.92" />
    </svg>
  ),
  hostinger: (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <path d="M16.415 0v7.16l5.785 3.384V2.949L16.415 0ZM1.8 0v11.237h18.815L14.89 8.09l-7.457-.003V3.024L1.8 0Zm14.615 20.894v-5.019l-7.514-.005c.007.033-5.82-3.197-5.82-3.197l19.119.091V24l-5.785-3.106ZM1.8 12.763v11.235l5.785-3.024v-5.064L1.8 12.763Z" fill="#673DE6" />
    </svg>
  ),
  javascript: <img src={javascriptIconImg} alt="JavaScript" className="tech-diamond-icon" style={{ objectFit: 'contain' }} />,
  nextjs: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <circle cx="16" cy="16" r="16" fill="#000000" />
      <path d="M22.5 24.5L12.8 11.2H10v11.8h2.5v-8.3l8.6 11.8h1.4zM20.2 11.2h2.5v7.2h-2.5z" fill="#FFFFFF" />
    </svg>
  ),
  python: <img src={pythonIconImg} alt="Python" className="tech-diamond-icon" style={{ objectFit: 'contain', transform: 'scale(1.18)' }} />,
  tailwind: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <path d="M9 13.5c1.4-2.8 3.5-3.8 6.3-3 1.6.5 2.8 1.6 4.1 2.8 2.1 2 4.4 4.2 9.6 4.2 1.4 0 2.6-.4 3.6-1.2-1.4 2.8-3.5 3.8-6.3 3-1.6-.5-2.8-1.6-4.1-2.8-2.1-2-4.4-4.2-9.6-4.2-1.4 0-2.6.4-3.6 1.2zm-9 9c1.4-2.8 3.5-3.8 6.3-3 1.6.5 2.8 1.6 4.1 2.8 2.1 2 4.4 4.2 9.6 4.2 1.4 0 2.6-.4 3.6-1.2-1.4 2.8-3.5 3.8-6.3 3-1.6-.5-2.8-1.6-4.1-2.8-2.1-2-4.4-4.2-9.6-4.2-1.4 0-2.6.4-3.6 1.2z" fill="#38BDF8" />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="tech-diamond-icon">
      <path d="M2.5 10.5L16 4l13.5 6.5L16 17 2.5 10.5z" fill="#D82C20" />
      <path d="M2.5 15.5L16 22l13.5-6.5L16 9 2.5 15.5z" fill="#A81F17" />
      <path d="M2.5 21.5L16 28l13.5-6.5L16 15 2.5 21.5z" fill="#7D130E" />
      <circle cx="16" cy="7" r="1.5" fill="#FFFFFF" />
    </svg>
  )
};

// EXACTLY 4 ROWS — Staggered Interlocking Diamond Lattice (6 - 7 - 6 - 7 = 26 items)
const row1 = [
  { name: 'React', icon: Icons.react },
  { name: 'Redux', icon: Icons.redux },
  { name: 'Vite', icon: Icons.vite },
  { name: 'Next.js', icon: Icons.nextjs },
  { name: 'JavaScript', icon: Icons.javascript },
  { name: 'Tailwind CSS', icon: Icons.tailwind }
];

const row2 = [
  { name: 'Node.js', icon: Icons.nodejs },
  { name: 'Express.js', icon: Icons.express },
  { name: 'Python', icon: Icons.python },
  { name: 'PostgreSQL', icon: Icons.postgresql },
  { name: 'MySQL', icon: Icons.mysql },
  { name: 'MongoDB', icon: Icons.mongodb },
  { name: 'TiDB', icon: Icons.tidb }
];

const row3 = [
  { name: 'Firebase', icon: Icons.firebase },
  { name: 'SQL', icon: Icons.sql },
  { name: 'Redis', icon: Icons.redis },
  { name: 'AWS Cloud', icon: Icons.aws },
  { name: 'Docker', icon: Icons.docker },
  { name: 'Figma', icon: Icons.figma }
];

const row4 = [
  { name: 'Netlify', icon: Icons.netlify },
  { name: 'Hostinger', icon: Icons.hostinger },
  { name: 'Razorpay', icon: Icons.razorpay },
  { name: 'Easebuzz', icon: Icons.easebuzz },
  { name: 'Git', icon: Icons.git },
  { name: 'GitHub', icon: Icons.github },
  { name: 'Nodemailer', icon: Icons.nodemailer }
];

// Responsive mobile pill lanes (all 26 technologies grouped into 3 counter-flowing lanes)
const mobileLane1 = [...row1, row2[0], row2[1], row2[2]];
const mobileLane2 = [row2[3], row2[4], row2[5], row2[6], row3[0], row3[1], row3[2], row3[3], row3[4]];
const mobileLane3 = [row3[5], ...row4];

const MarqueePill = ({ item, ariaHidden = false }) => (
  <div className="tech-pill-card" aria-hidden={ariaHidden || undefined}>
    <span className="tech-pill-icon" aria-hidden="true">
      {item.icon}
    </span>
    <span className="tech-pill-name">{item.name}</span>
  </div>
);

const TechStackSection = () => {
  return (
    <section className="tech-stack-section">
      {/* Background Decor */}
      <div className="tech-stack-bg-pattern" aria-hidden="true" />
      <div className="tech-stack-ambient-glow" aria-hidden="true" />

      <div className="tech-stack-container">

        {/* Header - Enterprise Typographic Framing */}
        <div className="tech-header-wrap">
          <div className="tech-header-aligned">
            <div className="tech-header-line" aria-hidden="true" />
            <h2 className="tech-header-title">
              The technology <span className="tech-title-accent">behind EduCrop</span>
            </h2>
            <div className="tech-header-line" aria-hidden="true" />
          </div>
          <p className="tech-header-desc">
            Proven frameworks, secure cloud databases and trusted payment partners keep EduCrop fast and dependable.
          </p>
        </div>

        {/* Static Diamond Grid Mesh (Exact 4 Rows - Pure Logos Only) */}
        <div className="tech-diamond-mesh">

          {/* Row 1: 6 Diamonds */}
          <div className="tech-diamond-row tech-row-1">
            {row1.map((item, idx) => (
              <div key={`row1-${idx}`} className="tech-diamond-cell">
                <div className="tech-diamond-card" title={item.name}>
                  <div className="tech-diamond-inner">
                    <div className="tech-diamond-icon-wrap">
                      {item.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 7 Diamonds (interlocking) */}
          <div className="tech-diamond-row tech-row-2">
            {row2.map((item, idx) => (
              <div key={`row2-${idx}`} className="tech-diamond-cell">
                <div className="tech-diamond-card" title={item.name}>
                  <div className="tech-diamond-inner">
                    <div className="tech-diamond-icon-wrap">
                      {item.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3: 6 Diamonds */}
          <div className="tech-diamond-row tech-row-3">
            {row3.map((item, idx) => (
              <div key={`row3-${idx}`} className="tech-diamond-cell">
                <div className="tech-diamond-card" title={item.name}>
                  <div className="tech-diamond-inner">
                    <div className="tech-diamond-icon-wrap">
                      {item.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Row 4: 7 Diamonds (interlocking) */}
          <div className="tech-diamond-row tech-row-4">
            {row4.map((item, idx) => (
              <div key={`row4-${idx}`} className="tech-diamond-cell">
                <div className="tech-diamond-card" title={item.name}>
                  <div className="tech-diamond-inner">
                    <div className="tech-diamond-icon-wrap">
                      {item.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Mobile & Tablet Seamless Auto-Scrolling Pill Marquee (<= 768px only) */}
        <div className="tech-mobile-marquee" aria-label="Technologies powering EduCrop">
          {[
            { items: mobileLane1, dir: 'fwd', key: 'lane1' },
            { items: mobileLane2, dir: 'rev', key: 'lane2' },
            { items: mobileLane3, dir: 'fwd-slow', key: 'lane3' },
          ].map((lane) => (
            <div key={lane.key} className="tech-marquee-viewport">
              <div className={`tech-marquee-track tech-marquee-track--${lane.dir}`}>
                {lane.items.map((item, idx) => (
                  <MarqueePill key={`${lane.key}-a-${idx}`} item={item} />
                ))}
                {lane.items.map((item, idx) => (
                  <MarqueePill key={`${lane.key}-b-${idx}`} item={item} ariaHidden />
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechStackSection;
