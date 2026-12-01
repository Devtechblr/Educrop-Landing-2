import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout, { LegalContact } from '../components/LegalLayout';
import { LEGAL } from '../data/legal';

/*
 * Privacy Policy — written for India's Digital Personal Data Protection Act, 2023
 * ("DPDP Act") and the Information Technology Act, 2000 and its Rules.
 * Describes what this website and the EduCrop platform actually collect.
 * Have it reviewed by a qualified lawyer before relying on it.
 */

const SUMMARY = [
  'EduCrop is run by Dev Creations & Solutions in Bengaluru, India.',
  'On this website we only collect what you choose to send us — for example through the contact form or chat assistant.',
  'Inside the EduCrop app, your school decides what student, parent and staff data is recorded. We process it only on the school’s instructions.',
  'We never sell personal data and we don’t show advertising or track children for marketing.',
  'You can ask to see, correct or delete your data at any time by writing to info@educrop.com.',
];

const SECTIONS = [
  {
    id: 'who-we-are',
    title: 'Who we are and what this policy covers',
    content: (
      <>
        <p>
          EduCrop is a school management platform operated by <b>{LEGAL.company}</b>, {LEGAL.address}
          (“EduCrop”, “we”, “us”). This policy explains how we handle personal data when you use:
        </p>
        <ul>
          <li>this website ({LEGAL.website}), including the contact form, price calculator, tutorials and chat assistant;</li>
          <li>the EduCrop web application and the EduCrop mobile apps (together, the “Platform”); and</li>
          <li>our sales, onboarding and support communications.</li>
        </ul>
        <p>By using our website or the Platform, you acknowledge that you have read this policy.</p>
      </>
    ),
  },
  {
    id: 'roles',
    title: 'Our role: website data and school data',
    content: (
      <>
        <p>We handle personal data in two different roles:</p>
        <ul>
          <li>
            <b>Website and sales enquiries.</b> When you contact us or use this website, we decide why and how
            your data is used. For this data we are the <b>Data Fiduciary</b> under the DPDP Act.
          </li>
          <li>
            <b>Data inside the Platform.</b> When a school, college or other institution (“School”) subscribes to
            EduCrop, the School decides what information about its students, parents and staff is recorded and how
            it is used. The School is the <b>Data Fiduciary</b> and EduCrop acts as its <b>Data Processor</b>,
            processing that data only to provide the Platform and on the School’s documented instructions.
          </li>
        </ul>
        <p className="lg-note">
          If you are a student, parent or staff member and have a question about the records your School keeps on
          EduCrop, please contact your School first. We will support the School in responding to your request.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What information we collect',
    content: (
      <>
        <h3>Information you give us on this website</h3>
        <table className="lg-table">
          <thead>
            <tr><th>Where</th><th>What we collect</th></tr>
          </thead>
          <tbody>
            <tr><td>Contact form</td><td>School or college name, your name, email address, phone number, number of students and your message.</td></tr>
            <tr><td>Price calculator</td><td>Number of students, the modules and payment options you choose. No name or contact details are needed to see an estimate.</td></tr>
            <tr><td>Chat assistant</td><td>The questions you type and the replies generated.</td></tr>
            <tr><td>WhatsApp, phone or email</td><td>Whatever you choose to share with us when you contact us through these channels.</td></tr>
          </tbody>
        </table>

        <h3>Information processed in the Platform for Schools</h3>
        <p>Depending on the modules a School uses, the Platform may process:</p>
        <ul>
          <li><b>Student information</b> — name, class and section, roll number, photograph, date of birth, attendance, timetable, assignments, results, leave requests and gate passes.</li>
          <li><b>Parent and guardian information</b> — name, relationship to the student, phone number and email address.</li>
          <li><b>Staff information</b> — name, role, contact details, attendance and records needed for payroll.</li>
          <li><b>Fee and payment records</b> — fee structures, dues, receipts and payment status. Card, UPI and bank details are entered on our payment partners’ secure pages; we do not store full card numbers.</li>
          <li><b>Transport information</b> — bus routes, stops and the live location of school vehicles during trips.</li>
          <li><b>Visitor records</b> — visitor name, phone number, purpose of visit, entry and exit times, and, where the School enables it, a photograph or identity document details.</li>
          <li><b>Messages</b> — announcements, queries and replies exchanged between the School, staff and parents.</li>
        </ul>

        <h3>Information collected automatically</h3>
        <ul>
          <li><b>Technical data.</b> Like most websites, our hosting providers record basic technical information such as IP address, browser type, device type and pages requested, to deliver the site and keep it secure.</li>
          <li><b>Browser storage.</b> We store small items in your browser, for example the position of the chat button, a temporary chat session ID and your tutorial progress. Tutorial progress stays on your device and is not sent to us.</li>
          <li><b>No advertising or analytics cookies.</b> This website does not use advertising cookies or third-party analytics trackers.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use information',
    content: (
      <>
        <p>We use personal data only for clear, specific purposes:</p>
        <ul>
          <li>to reply to your enquiry, arrange a demo and prepare a quotation;</li>
          <li>to set up, operate, maintain and support the Platform for Schools;</li>
          <li>to send service messages, such as account, security and billing notices;</li>
          <li>to keep our website and Platform secure and to prevent fraud and misuse;</li>
          <li>to improve our products, using information that is aggregated or does not identify individuals where possible; and</li>
          <li>to comply with the law and respond to lawful requests from authorities.</li>
        </ul>
        <p>
          We <b>do not sell</b> personal data, we <b>do not use</b> Platform data for advertising, and we do not
          send marketing messages without your consent. You can opt out of marketing at any time.
        </p>
      </>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Why we are allowed to process data',
    content: (
      <>
        <p>Under the DPDP Act we process personal data on the following grounds:</p>
        <ul>
          <li><b>Consent</b> — for example when you submit the contact form or start a chat, for the purpose described at that point. You can withdraw consent at any time; this does not affect processing already carried out.</li>
          <li><b>Legitimate uses</b> permitted by the DPDP Act — for example where you voluntarily provide data for a specified purpose, or where processing is needed to comply with law.</li>
          <li><b>The School’s instructions</b> — for data in the Platform, we rely on the School’s lawful basis and instructions, as set out in our agreement with the School.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children’s data',
    content: (
      <>
        <p>
          Many users of the Platform are students under 18, who are “children” under the DPDP Act. We take
          particular care with their data:
        </p>
        <ul>
          <li>Schools are responsible for obtaining verifiable consent from a parent or lawful guardian before a child’s data is entered into the Platform, as required by law.</li>
          <li>We process children’s data only to provide the Platform to the School and never for tracking, behavioural monitoring or targeted advertising directed at children.</li>
          <li>We do not knowingly collect personal data directly from children through this website. If you are under 18, please ask a parent or teacher to contact us on your behalf.</li>
        </ul>
        <p>If you believe a child’s data has been shared with us without proper consent, please contact us and we will act promptly.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    content: (
      <>
        <p>We share personal data only where needed, and only with:</p>
        <ul>
          <li><b>Your School</b> — Platform data belongs to and is shared with the School that uses EduCrop.</li>
          <li>
            <b>Service providers who work for us</b>, under contracts that require them to protect the data and use
            it only to provide their service. These include cloud hosting and server providers, the form service that
            delivers contact-form messages to our inbox (Web3Forms), the AI provider that powers the chat assistant
            (Google, through its Gemini service), messaging providers for SMS, email and app notifications, and
            payment gateways for fee payments.
          </li>
          <li><b>Authorities</b> — where we are required to by law, court order or a lawful request from a government agency.</li>
          <li><b>A successor business</b> — if EduCrop is merged, acquired or restructured, subject to the same protections.</li>
        </ul>
        <p>
          When you choose to contact us on WhatsApp, open our YouTube tutorials, or follow a link to Google Play,
          Instagram or Google Maps, those services process your data under their own privacy policies.
        </p>
      </>
    ),
  },
  {
    id: 'chat-assistant',
    title: 'The chat assistant',
    content: (
      <>
        <p>
          The chat assistant on this website answers questions about EduCrop. Your messages are sent to our server
          and to Google’s Gemini service to generate a reply.
        </p>
        <ul>
          <li>Our server keeps only the last few messages of a conversation, in temporary memory, so the assistant can follow the conversation. They are deleted automatically after 30 minutes of inactivity.</li>
          <li>We do not record the text of your messages in our server logs.</li>
          <li>Please do not share sensitive personal information, such as a student’s health details, passwords or payment information, in the chat.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'storage',
    title: 'Where data is stored',
    content: (
      <p>
        Data is stored on secure cloud servers operated by our service providers, which may be located in India or
        in other countries. Wherever data is stored, we take reasonable steps to protect it as described in this
        policy, and we will comply with any restrictions the Government of India notifies on transferring personal
        data outside India.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    content: (
      <ul>
        <li><b>Enquiries and sales conversations</b> — for as long as needed to respond and follow up on your enquiry, and then deleted, unless you become a customer or the law requires us to keep them longer.</li>
        <li><b>Platform data</b> — for as long as the School’s subscription is active. When a subscription ends, we return or delete the School’s data as set out in our agreement with the School, except where the law requires us to keep certain records.</li>
        <li><b>Billing and tax records</b> — for the period required by Indian tax and accounting laws.</li>
        <li><b>Chat assistant</b> — conversation memory is deleted after 30 minutes of inactivity.</li>
      </ul>
    ),
  },
  {
    id: 'security',
    title: 'How we protect information',
    content: (
      <>
        <p>
          We follow reasonable security practices and procedures, including encryption of data in transit,
          role-based access so people see only what they need, authentication controls, regular backups and limits
          on staff access.
        </p>
        <p>
          No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If a
          personal data breach occurs, we will inform the affected School and individuals and the Data Protection
          Board of India as required by law.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    content: (
      <>
        <p>Subject to the DPDP Act, you have the right to:</p>
        <ul>
          <li>obtain a summary of the personal data we process about you and how it is used;</li>
          <li>have inaccurate or incomplete data corrected, completed or updated;</li>
          <li>have your data erased when it is no longer needed, unless we must keep it by law;</li>
          <li>withdraw consent you have given;</li>
          <li>have your grievances addressed; and</li>
          <li>nominate another person to exercise these rights on your behalf in case of death or incapacity.</li>
        </ul>
        <p>
          To use these rights, email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. We may need to confirm your
          identity before acting on a request. For data held in the Platform, we will forward your request to your
          School and help it respond.
        </p>
      </>
    ),
  },
  {
    id: 'grievance',
    title: 'Grievance Officer',
    content: (
      <>
        <p>
          In accordance with the Information Technology Act, 2000 and the rules made under it, and the DPDP Act, you can
          raise any concern about how your personal data is handled with our Grievance Officer:
        </p>
        <LegalContact grievance />
        <p>
          We will acknowledge your complaint and aim to resolve it within one month of receiving it. If you are not
          satisfied with our response, you may approach the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: 'links',
    title: 'Links to other websites',
    content: (
      <p>
        Our website contains links to other services, such as WhatsApp, YouTube, Google Play, Instagram and Google
        Maps. We are not responsible for their content or privacy practices, so please read their policies.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    content: (
      <p>
        We may update this policy from time to time. The “Last updated” date at the top shows when it last changed. If
        we make significant changes, we will let Schools know directly and highlight the change on this page.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    content: (
      <>
        <p>
          For questions about this policy, write to us. See also our{' '}
          <Link to="/terms">Terms of Service</Link>.
        </p>
        <LegalContact />
      </>
    ),
  },
];

const Privacy = () => (
  <LegalLayout
    path="/privacy"
    eyebrow="Legal"
    title="Privacy Policy"
    intro="How EduCrop collects, uses and protects personal data on this website and in the EduCrop platform — written in plain language."
    summary={SUMMARY}
    sections={SECTIONS}
  />
);

export default Privacy;
