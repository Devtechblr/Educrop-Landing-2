import React from 'react';
import LegalLayout, { LegalContact } from '../components/LegalLayout';
import { LEGAL } from '../data/legal';

/*
 * Accessibility Statement — describes only what the site actually does today,
 * with known limitations listed honestly. Update it after each accessibility review.
 */

const SUMMARY = [
  'We want everyone — including people with disabilities — to be able to use EduCrop.',
  'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.',
  'Some parts of the website and apps do not fully meet this standard yet; they are listed below.',
  'If anything is hard to use, tell us at info@educrop.com and we will help.',
];

const SECTIONS = [
  {
    id: 'commitment',
    title: 'Our commitment',
    content: (
      <p>
        {LEGAL.company} wants the EduCrop website, web application and mobile apps to be usable by as many people as
        possible, including administrators, teachers, parents and students with disabilities. This commitment is in line
        with the spirit of India’s Rights of Persons with Disabilities Act, 2016.
      </p>
    ),
  },
  {
    id: 'standard',
    title: 'The standard we follow',
    content: (
      <p>
        We aim to conform to the <b>Web Content Accessibility Guidelines (WCAG) 2.1, Level AA</b>, published by the World
        Wide Web Consortium (W3C). These guidelines explain how to make digital content more accessible to people with
        visual, hearing, motor and cognitive disabilities. Based on our own review, this website <b>partially conforms</b>:
        some content does not yet fully meet the standard.
      </p>
    ),
  },
  {
    id: 'what-we-do',
    title: 'What we have done on this website',
    content: (
      <ul>
        <li><b>Clear structure</b> — pages use headings in a logical order and standard page regions, so screen readers can move around easily.</li>
        <li><b>Keyboard access</b> — menus, buttons, tabs, forms and the video player can be used with a keyboard, and dialogs close with the Esc key.</li>
        <li><b>Readable text</b> — text and background colours are chosen for strong contrast, and content stays usable when you zoom the page up to 200%.</li>
        <li><b>Text alternatives</b> — meaningful images have descriptions; purely decorative graphics are hidden from screen readers.</li>
        <li><b>Labelled forms</b> — every form field has a visible label, and required fields are marked.</li>
        <li><b>Reduced motion</b> — if you turn on “reduce motion” in your device settings, most animations on this website stop.</li>
        <li><b>Works on any screen</b> — layouts adapt to phones, tablets and computers without sideways scrolling.</li>
      </ul>
    ),
  },
  {
    id: 'limitations',
    title: 'Known limitations',
    content: (
      <>
        <p>We are aware of the following and are working to improve them:</p>
        <ul>
          <li><b>Tutorial videos</b> — some videos on our YouTube channel do not yet have accurate captions or transcripts.</li>
          <li><b>Decorative animation</b> — a few visual effects, such as the 3D badge on the About page, cannot be fully described to screen-reader users. They do not contain information you need.</li>
          <li><b>Illustrative previews</b> — sample dashboards and app screens shown on the website are hidden from screen readers because they contain example data; the same information is described in the surrounding text.</li>
          <li><b>Third-party content</b> — embedded or linked services such as YouTube, Google Maps and WhatsApp are outside our control and may have their own accessibility issues.</li>
          <li><b>The EduCrop apps</b> — accessibility of the web application and mobile apps is reviewed separately and may differ from this website.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'device-settings',
    title: 'Using your own device settings',
    content: (
      <>
        <p>Your browser and device include tools that work with our website, for example:</p>
        <ul>
          <li>zooming in with <b>Ctrl</b> and <b>+</b> (or <b>⌘</b> and <b>+</b> on a Mac);</li>
          <li>screen readers such as NVDA or Narrator on Windows, VoiceOver on Apple devices and TalkBack on Android;</li>
          <li>high-contrast, larger-text and reduce-motion settings in your operating system.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'feedback',
    title: 'Feedback and help',
    content: (
      <>
        <p>
          If you find something on our website or apps difficult to use, or you need information in a different format,
          please tell us. Include the page address and a short description of the problem, and we will try to help — for
          example by sending the information another way.
        </p>
        <LegalContact />
        <p>We aim to respond to accessibility feedback within 5 working days.</p>
      </>
    ),
  },
  {
    id: 'review',
    title: 'How we review accessibility',
    content: (
      <p>
        This statement is based on a self-assessment of the website by our team. We review accessibility when we make
        significant changes to the website, and we will update this statement as improvements are made. This statement
        was last reviewed on {LEGAL.updated}.
      </p>
    ),
  },
];

const Accessibility = () => (
  <LegalLayout
    path="/accessibility"
    eyebrow="Legal"
    title="Accessibility Statement"
    intro="Our commitment to making EduCrop usable for everyone, what we have done so far, and where we still need to improve."
    summary={SUMMARY}
    sections={SECTIONS}
  />
);

export default Accessibility;
