import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './Contact.css';
import { useScrollReveal } from '../hooks/useScrollReveal';
import LandingFooter from '../components/LandingFooter';
import contactPhoneIcon from '../assets/images/contact-phone.png';
import contactWhatsappIcon from '../assets/images/contact-whatsapp.png';
import contactGmailIcon from '../assets/images/contact-gmail.png';
import contactYoutubeIcon from '../assets/images/contact-youtube.png';
import contactMapsIcon from '../assets/images/contact-maps.png';
import contactInstagramIcon from '../assets/images/contact-instagram.png';

import contactPhoneBlack from '../assets/images/contact-phone-black.png';
import contactWhatsappBlack from '../assets/images/contact-whatsapp-black.png';
import contactEmailBlack from '../assets/images/contact-email-black.png';
import contactYoutubeBlack from '../assets/images/contact-youtube-black.png';
import contactInstagramBlack from '../assets/images/contact-instagram-black.png';
import contactAddressBlack from '../assets/images/contact-address-black.png';

const YouTubeIcon = ({ size = 19 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FAQ_DATA = [
  {
    question: "How quickly can our institution onboard and implement EduCrop?",
    answer: "Most schools complete onboarding within 3 to 7 working days. Our dedicated implementation team handles data migration from your existing spreadsheets or legacy systems, sets up custom grading and fee schedules, and conducts comprehensive staff training."
  },
  {
    question: "Does EduCrop require any local servers or special hardware?",
    answer: "No on-premise hardware or servers are required. EduCrop is 100% cloud-hosted with automatic backups, 99.9% uptime, and cross-platform access via modern web browsers and mobile apps for iOS and Android."
  },
  {
    question: "Can parents track live transport, attendance, and fee payments on mobile?",
    answer: "Yes. Parents get a dedicated mobile app featuring real-time GPS bus tracking, instant attendance alerts, automated fee due reminders with online payment gateways, and direct teacher communications."
  },
  {
    question: "How secure is our student and institutional data?",
    answer: "We adhere to enterprise-grade security standards with AES-256 bit encryption at rest and in transit, role-based access permissions, multi-factor authentication, and daily automated cloud backups."
  },
  {
    question: "Can we request a personalized live demo or pilot for our management?",
    answer: "Yes! You can fill out the contact form above or reach us on WhatsApp. Our education specialists will arrange an interactive walkthrough tailored to your school's unique workflows and size."
  },
  {
    question: "What kind of ongoing technical support and maintenance do you provide?",
    answer: "We provide dedicated account managers, 24/7 priority support via WhatsApp, phone, and email, along with regular feature updates and on-demand staff refresher workshops."
  }
];

const Contact = () => {
  useScrollReveal();

  useEffect(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);

  // A price request from the header popup arrives with the student count and modules filled in
  const location = useLocation();
  const prefill = location.state || {};
  const [formData, setFormData] = useState({
    organizationName: '',
    mailId: '',
    contactPerson: '',
    contactNo: '',
    studentCount: prefill.studentCount || '',
    message: prefill.message || ''
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [appliedQuoteId, setAppliedQuoteId] = useState(prefill.quoteId || null);
  const resetTimerRef = useRef(null);

  const incomingQuoteId = location.state?.quoteId || null;
  if (incomingQuoteId && incomingQuoteId !== appliedQuoteId) {
    setAppliedQuoteId(incomingQuoteId);
    setIsSubmitted(false);
    setSubmitError('');
    setFormData((prev) => ({
      ...prev,
      studentCount: location.state.studentCount ?? prev.studentCount,
      message: location.state.message ?? prev.message,
    }));
  }

  useEffect(() => {
    if (!incomingQuoteId) return;
    document.querySelector('.contact-card-right')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [incomingQuoteId]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Block non-alphabet characters in the contactPerson field
    if (name === 'contactPerson') {
      if (!/^[a-zA-Z\s]*$/.test(newValue)) {
        return;
      }
    }

    // Block non-numeric characters for contactNo and studentCount
    if (name === 'contactNo' || name === 'studentCount') {
      if (!/^\d*$/.test(newValue)) {
        return;
      }
    }

    // Auto-complete email when '@' is typed
    if (name === 'mailId') {
      if (newValue.endsWith('@') && !formData.mailId.endsWith('@')) {
        newValue = newValue + 'gmail.com';
      }
    }

    setFormData(prev => ({ ...prev, [name]: newValue }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let valid = true;
    let newErrors = {};

    // Validate Email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.mailId.trim())) {
      newErrors.mailId = 'Please enter a valid email address.';
      valid = false;
    }

    if (valid) {
      setSubmitError('');
      setIsSubmitting(true);
      try {
        const res = await fetch('/.netlify/functions/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const resData = await res.json().catch(() => ({}));
        setIsSubmitting(false);

        if (res.ok && resData.success) {
          setIsSubmitted(true);
          if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
          resetTimerRef.current = setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
              organizationName: '',
              mailId: '',
              contactPerson: '',
              contactNo: '',
              studentCount: '',
              message: ''
            });
          }, 6000);
        } else {
          setSubmitError(resData.error || 'Unable to send email right now. Please try again.');
        }
      } catch (err) {
        setIsSubmitting(false);
        setSubmitError('Network error while sending email. Please try again.');
        console.error('Form submission error:', err);
      }
    } else {
      setErrors(newErrors);
    }
  };

  const handleWhatsAppSend = (e) => {
    if (e) e.preventDefault();

    const lines = [
      'Hello EduCrop, I would like to inquire about your platform:',
      '',
      `*School / College:* ${formData.organizationName || 'Not specified'}`,
      `*Contact Person:* ${formData.contactPerson || 'Not specified'}`,
      `*Phone Number:* ${formData.contactNo || 'Not specified'}`,
      `*Email:* ${formData.mailId || 'Not specified'}`,
      `*Student Count:* ${formData.studentCount || 'Not specified'}`,
    ];

    if (formData.message && formData.message.trim()) {
      lines.push(`*Message:* ${formData.message.trim()}`);
    }

    const fullMessage = lines.join('\n');
    const waUrl = `https://wa.me/917337840612?text=${encodeURIComponent(fullMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page">
      {/* ── Main Unified Contact Card Section ── */}
      <section className="contact-unified-section">
        {/* Ambient Decorative Lighting Mesh */}
        <div className="contact-ambient-glow" aria-hidden="true" />
        <div className="contact-ambient-glow-2" aria-hidden="true" />

        <div className="contact-unified-container">
          <div className="contact-page-intro reveal-on-scroll">
            <span className="contact-eyebrow">LET&apos;S TALK</span>
            <h1 className="contact-title">
              GET <span className="contact-title-accent">IN TOUCH.</span>
            </h1>
          </div>

          <div className="contact-unified-card reveal-on-scroll">

            {/* ───── LEFT COLUMN: Contact Details (GrabUI Reference Style) ───── */}
            <div className="contact-card-left">
              {/* Contact List */}
              <div className="contact-info-list">
                {/* Phone */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactPhoneIcon} alt="Phone" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">Phone Number</span>
                    <a href="tel:+917337840612" className="contact-entry-link">
                      +91 73378 40612
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactWhatsappIcon} alt="WhatsApp" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">WhatsApp</span>
                    <a
                      href="https://wa.me/917337840612"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-entry-link"
                    >
                      +91 73378 40612
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactGmailIcon} alt="Email" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">Email</span>
                    <a href="mailto:info@educrop.com" className="contact-entry-link">
                      info@educrop.com
                    </a>
                  </div>
                </div>

                {/* YouTube */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactYoutubeIcon} alt="YouTube" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">YouTube</span>
                    <a
                      href="https://youtube.com/@educropblr?si=UbiaZohs1gdn3jsl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-entry-link"
                    >
                      @educropblr
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactInstagramIcon} alt="Instagram" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">Instagram</span>
                    <a
                      href="https://www.instagram.com/educropblr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-entry-link"
                    >
                      @educropblr
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="contact-info-entry">
                  <div className="contact-entry-icon" aria-hidden="true">
                    <img src={contactMapsIcon} alt="Address" className="contact-brand-icon" />
                  </div>
                  <div className="contact-entry-details">
                    <span className="contact-entry-label">Address</span>
                    <a
                      href="https://maps.google.com/?q=88,+KR+Defense+Colony,+Virgonagar,+Chimasandra,+Karnataka+560049"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-entry-link address-text"
                    >
                      88, KR Defense Colony, Virgonagar,<br />
                      Chimasandra, Karnataka 560049
                    </a>
                  </div>
                </div>
              </div>

              {/* Follow Us / Social Icon Row */}
              <div className="contact-follow-block">
                <span className="contact-follow-label">Follow us</span>
                <div className="contact-social-icons">
                  <a
                    href="https://www.instagram.com/educropblr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    title="Instagram Profile"
                    aria-label="Instagram"
                  >
                    <img src={contactInstagramBlack} alt="Instagram" className="contact-social-img" />
                  </a>

                  <a
                    href="https://youtube.com/@educropblr?si=UbiaZohs1gdn3jsl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    title="YouTube Channel"
                    aria-label="YouTube"
                  >
                    <img src={contactYoutubeBlack} alt="YouTube" className="contact-social-img" />
                  </a>

                  <a
                    href="https://wa.me/917337840612"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    title="WhatsApp Support"
                    aria-label="WhatsApp"
                  >
                    <img src={contactWhatsappBlack} alt="WhatsApp" className="contact-social-img" />
                  </a>

                  <a
                    href="mailto:info@educrop.com"
                    className="contact-social-btn"
                    title="Email Us"
                    aria-label="Email"
                  >
                    <img src={contactEmailBlack} alt="Email" className="contact-social-img" />
                  </a>

                  <a
                    href="tel:+917337840612"
                    className="contact-social-btn"
                    title="Call Us"
                    aria-label="Phone"
                  >
                    <img src={contactPhoneBlack} alt="Phone" className="contact-social-img" />
                  </a>

                  <a
                    href="https://maps.google.com/?q=88,+KR+Defense+Colony,+Virgonagar,+Chimasandra,+Karnataka+560049"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    title="Our Campus Location"
                    aria-label="Google Maps"
                  >
                    <img src={contactAddressBlack} alt="Location" className="contact-social-img" />
                  </a>
                </div>
              </div>
            </div>

            {/* ───── RIGHT COLUMN: Modern Form ───── */}
            <div className="contact-card-right">
              {isSubmitted ? (
                <div className="contact-success-state">
                  <div className="success-icon-badge">
                    <CheckCircle size={44} />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>
                    Thank you for reaching out to EduCrop. Our product team will review your inquiry
                    and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    className="btn-success-reset"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-styled-form" onSubmit={handleSubmit}>
                  {/* Row 1: Org Name + Mail ID */}
                  <div className="contact-form-row">
                    <div className="contact-field-group">
                      <label htmlFor="organizationName">
                        Organisation Name <span className="req-dot">*</span>
                      </label>
                      <input
                        id="organizationName"
                        type="text"
                        name="organizationName"
                        placeholder=" "
                        value={formData.organizationName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="contact-field-group">
                      <label htmlFor="mailId">
                        yourname@gmail.com <span className="req-dot">*</span>
                      </label>
                      <input
                        id="mailId"
                        type="email"
                        name="mailId"
                        placeholder=" "
                        value={formData.mailId}
                        onChange={handleInputChange}
                        required
                      />
                      {errors.mailId && (
                        <span className="field-error-msg">{errors.mailId}</span>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Name + Contact Phone No */}
                  <div className="contact-form-row">
                    <div className="contact-field-group">
                      <label htmlFor="contactPerson">
                        Your full name <span className="req-dot">*</span>
                      </label>
                      <input
                        id="contactPerson"
                        type="text"
                        name="contactPerson"
                        placeholder=" "
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="contact-field-group">
                      <label htmlFor="contactNo">
                        10-digit phone number <span className="req-dot">*</span>
                      </label>
                      <input
                        id="contactNo"
                        type="tel"
                        name="contactNo"
                        placeholder=" "
                        value={formData.contactNo}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Row 3: How many students are there? */}
                  <div className="contact-field-group">
                    <label htmlFor="studentCount">
                      Student count <span className="req-dot">*</span>
                    </label>
                    <input
                      id="studentCount"
                      type="text"
                      name="studentCount"
                      placeholder=" "
                      value={formData.studentCount}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Row 4: Your Message */}
                  <div className="contact-field-group">
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder=" "
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Form Action Buttons: Symmetrical Send Email + Send WhatsApp */}
                  {submitError && (
                    <div className="contact-submit-error" role="alert">
                      {submitError}
                    </div>
                  )}
                  <div className="contact-form-actions">
                    <button
                      type="submit"
                      className="contact-send-btn"
                      disabled={isSubmitting}
                      title="Send message directly via email"
                    >
                      <span className="csb-shimmer" aria-hidden="true" />
                      <span className="csb-icon" aria-hidden="true">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="4" width="20" height="16" rx="3" />
                          <polyline points="2,4 12,13 22,4" />
                        </svg>
                      </span>
                      <span className="csb-label">
                        {isSubmitting ? 'Sending…' : 'Send Email'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSend}
                      className="contact-whatsapp-send-btn"
                      title="Send inquiry details directly via WhatsApp"
                    >
                      <span className="csb-shimmer" aria-hidden="true" />
                      <span className="csb-icon" aria-hidden="true">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.112.552 4.088 1.516 5.802L0 24l6.389-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.37l-.36-.213-3.724.871.941-3.638-.234-.374A9.818 9.818 0 1112 21.818z"/>
                        </svg>
                      </span>
                      <span className="csb-label">Send WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ── Frequently Asked Questions Section ── */}
      <section className="contact-faq-section" id="faq">
        <div className="contact-faq-container reveal-on-scroll">
          <h2 className="contact-faq-title">Frequently asked questions</h2>

          <div className="contact-faq-list" role="region" aria-label="Frequently Asked Questions">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openFaq === index;
              const itemNum = String(index + 1).padStart(2, '0');
              const panelId = `faq-panel-${index}`;
              const btnId = `faq-btn-${index}`;

              return (
                <div key={index} className={`contact-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    id={btnId}
                    type="button"
                    className="contact-faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="contact-faq-q-left">
                      <span className="contact-faq-index" aria-hidden="true">{itemNum}</span>
                      <span className="contact-faq-question-text">{faq.question}</span>
                    </span>
                    <span className="contact-faq-toggle-icon" aria-hidden="true">
                      <span className="faq-bar faq-bar-h" />
                      <span className="faq-bar faq-bar-v" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`contact-faq-answer-collapse ${isOpen ? 'open' : ''}`}
                  >
                    <div className="contact-faq-answer-inner">
                      <div className="contact-faq-answer-divider" aria-hidden="true" />
                      <p className="contact-faq-answer-text">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
};

export default Contact;
