import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout, { LegalContact } from '../components/LegalLayout';
import { LEGAL } from '../data/legal';

/*
 * Terms of Service for the EduCrop website and platform (India).
 * A School's signed order form or agreement takes priority over these terms.
 * Have it reviewed by a qualified lawyer before relying on it.
 */

const SUMMARY = [
  'These terms apply to this website and to the EduCrop web and mobile apps.',
  'If your School has a signed agreement or order form with us, that agreement takes priority.',
  'Prices shown on the website, including the price calculator, are estimates — your written quotation is final.',
  'Your School owns its data; we use it only to provide EduCrop.',
  'These terms are governed by Indian law, with courts in Bengaluru, Karnataka.',
];

const SECTIONS = [
  {
    id: 'acceptance',
    title: 'About these terms',
    content: (
      <>
        <p>
          These Terms of Service (“Terms”) govern your use of the EduCrop website, web application and mobile apps
          (together, the “Services”), operated by <b>{LEGAL.company}</b>, {LEGAL.address} (“EduCrop”, “we”, “us”).
        </p>
        <p>
          By using the Services you agree to these Terms. If you use the Services on behalf of a school, college or
          other institution (“School”), you confirm that you are authorised to accept these Terms on its behalf. If you
          do not agree, please do not use the Services.
        </p>
      </>
    ),
  },
  {
    id: 'agreements',
    title: 'School agreements take priority',
    content: (
      <p>
        Schools subscribe to EduCrop under a quotation, order form or written agreement (the “School Agreement”) that
        sets out the modules, number of students, fees, term and any service levels. If anything in these Terms
        conflicts with a signed School Agreement, the School Agreement applies.
      </p>
    ),
  },
  {
    id: 'services',
    title: 'The Services',
    content: (
      <>
        <p>
          EduCrop provides cloud software for schools, including academic management (AMS), fee and receipt
          management (RMS), transport management (TMS) and visitor management (VMS), with apps for administrators,
          teachers and parents.
        </p>
        <p>
          We continuously improve the Services and may add, change or remove features. We will not remove a core
          feature a School has paid for during its subscription term without reasonable notice or an equivalent
          alternative.
        </p>
      </>
    ),
  },
  {
    id: 'accounts',
    title: 'Accounts and security',
    content: (
      <ul>
        <li>Schools create and manage accounts for their staff, parents and students, and are responsible for who they give access to.</li>
        <li>You must keep your login details confidential and must not share your account. You are responsible for activity carried out through your account.</li>
        <li>Tell us or your School immediately if you suspect unauthorised use of your account.</li>
        <li>You must provide accurate information and keep it up to date.</li>
      </ul>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    content: (
      <>
        <p>When using the Services, you must not:</p>
        <ul>
          <li>break any law, or use the Services for any fraudulent or harmful purpose;</li>
          <li>upload personal data you have no right or consent to share, or content that is unlawful, abusive, defamatory, obscene or harmful to children;</li>
          <li>harass, threaten or impersonate any person;</li>
          <li>try to gain unauthorised access to the Services, other accounts or our systems, or test their vulnerability without our written permission;</li>
          <li>introduce viruses, malware or anything designed to disrupt the Services;</li>
          <li>copy, scrape, resell, reverse engineer or build a competing product from the Services, except where the law expressly allows it; or</li>
          <li>use the Services to send spam or unsolicited messages.</li>
        </ul>
        <p>We may suspend access that breaks these rules, as described in “Suspension and termination”.</p>
      </>
    ),
  },
  {
    id: 'school-data',
    title: 'School data and privacy',
    content: (
      <>
        <ul>
          <li><b>The School owns its data.</b> Information that a School and its users enter into the Platform (“School Data”) belongs to the School.</li>
          <li><b>Our permission to use it.</b> The School allows us to store and process School Data only to provide, secure, support and improve the Services, and as required by law.</li>
          <li><b>The School’s responsibilities.</b> The School is responsible for having a lawful basis to collect School Data, including verifiable parental consent for children where the law requires it, and for the accuracy of the data it enters.</li>
          <li><b>Privacy.</b> How we handle personal data is explained in our <Link to="/privacy">Privacy Policy</Link>.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'fees',
    title: 'Fees and payment',
    content: (
      <>
        <ul>
          <li>Fees, billing periods and payment terms are set out in the School Agreement. Unless stated otherwise, fees are in Indian Rupees and exclude GST and other applicable taxes, which are added to invoices.</li>
          <li>Where a School chooses to pay in instalments or for a multi-year term, the amounts and due dates in the School Agreement apply.</li>
          <li>If payment is overdue, we may, after giving written notice and a reasonable period to pay, suspend access until the amount is paid.</li>
          <li>Except where the School Agreement says otherwise or the law requires, fees already paid are not refundable.</li>
          <li>Online payments are processed by third-party payment gateways under their own terms. We do not store full card details.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'estimates',
    title: 'Website information and price estimates',
    content: (
      <p>
        Prices, savings and examples shown on our website — including the price calculator — are estimates provided
        for information only. They are not an offer and do not create a contract. The price that applies to a School
        is the one in its written quotation or School Agreement. Dashboard figures and examples shown on the website are
        illustrative sample data.
      </p>
    ),
  },
  {
    id: 'ip',
    title: 'Intellectual property',
    content: (
      <>
        <p>
          The Services, including the software, design, logos, the EduCrop name, text, graphics and videos, are owned
          by or licensed to {LEGAL.company} and are protected by intellectual property laws.
        </p>
        <p>
          While a School’s subscription is active, we grant the School and its authorised users a limited,
          non-exclusive, non-transferable right to use the Services for the School’s own educational and
          administrative purposes. No other rights are granted.
        </p>
        <p>
          If you send us feedback or suggestions, we may use them to improve the Services without any obligation to you.
        </p>
      </>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    content: (
      <p>
        The Services link to or work with third-party services such as WhatsApp, YouTube, Google Play, Google Maps,
        Instagram, messaging providers and payment gateways. Your use of those services is governed by their own terms,
        and we are not responsible for them.
      </p>
    ),
  },
  {
    id: 'availability',
    title: 'Availability and support',
    content: (
      <p>
        We work to keep the Services available and secure and to resolve issues promptly, but we cannot promise that
        they will always be uninterrupted or error-free. We may carry out planned maintenance, and we will try to do so
        at times that cause the least disruption. Any specific service levels or support commitments are set out in the
        School Agreement.
      </p>
    ),
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    content: (
      <p>
        To the extent permitted by law, the Services are provided “as is” and “as available”. Except as expressly stated
        in these Terms or a School Agreement, we make no other warranties, whether express or implied, including
        warranties of merchantability, fitness for a particular purpose or non-infringement. Schools remain responsible
        for decisions they make using information in the Services.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    content: (
      <>
        <p>To the extent permitted by law:</p>
        <ul>
          <li>we are not liable for any indirect, incidental, special or consequential loss, or for loss of profits, revenue, goodwill or data arising from use of the Services; and</li>
          <li>our total liability for all claims relating to the Services in any 12-month period is limited to the fees the School paid to us for the Services in the 12 months before the event giving rise to the claim.</li>
        </ul>
        <p>
          Nothing in these Terms limits liability that cannot be limited under applicable law, including liability for
          fraud, or for death or personal injury caused by negligence.
        </p>
      </>
    ),
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    content: (
      <p>
        You agree to compensate us for reasonable losses and costs arising from your breach of these Terms, your misuse
        of the Services, or content or personal data you upload without the right to do so.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    content: (
      <>
        <ul>
          <li>You may stop using the Services at any time. A School may end its subscription as set out in its School Agreement.</li>
          <li>We may suspend or end access if you seriously or repeatedly break these Terms, if fees remain unpaid after notice, or if we must do so by law. Where reasonable, we will give notice first.</li>
          <li>When a subscription ends, the School can request an export of its School Data within the period set out in the School Agreement, after which we delete it as described in our <Link to="/privacy">Privacy Policy</Link>, except where the law requires us to keep it.</li>
        </ul>
        <p>Sections that by their nature should continue after termination, such as payment, intellectual property, limitation of liability and governing law, continue to apply.</p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    content: (
      <p>
        These Terms are governed by the laws of India. If a dispute arises, we will first try to resolve it with you in
        good faith through discussion. If it cannot be resolved within 30 days, the courts at Bengaluru, Karnataka will
        have exclusive jurisdiction.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    content: (
      <p>
        We may update these Terms from time to time. The “Last updated” date shows when they last changed. We will give
        Schools reasonable notice of significant changes. Continuing to use the Services after changes take effect means
        you accept the updated Terms.
      </p>
    ),
  },
  {
    id: 'general',
    title: 'General',
    content: (
      <p>
        If any part of these Terms is found to be unenforceable, the rest remains in effect. Our failure to enforce a
        right is not a waiver of it. You may not transfer your rights under these Terms without our written consent.
        These Terms, together with any School Agreement and our Privacy Policy, are the entire agreement about the
        Services.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact and complaints',
    content: (
      <>
        <p>
          For questions or complaints about the Services, contact us below. Concerns about personal data can also be
          raised with our Grievance Officer, as described in the <Link to="/privacy">Privacy Policy</Link>.
        </p>
        <LegalContact />
      </>
    ),
  },
];

const Terms = () => (
  <LegalLayout
    path="/terms"
    eyebrow="Legal"
    title="Terms of Service"
    intro="The rules for using the EduCrop website and platform, explained clearly — including how fees, school data and support work."
    summary={SUMMARY}
    sections={SECTIONS}
  />
);

export default Terms;
