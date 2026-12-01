import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Send, CheckCircle, Phone, Mail, MessageCircle, ArrowUpRight, Plus, Minus } from 'lucide-react';
import './Contact.css';
import { useScrollReveal } from '../hooks/useScrollReveal';
import LandingFooter from '../components/LandingFooter';

const PHONE_DISPLAY = '+91 73378 40612';
const PHONE_LINK = 'tel:+917337840612';
const WHATSAPP_LINK = 'https://wa.me/917337840612';
const EMAIL = 'info@educrop.com';
const MAPS_LINK = 'https://maps.google.com/?q=88,+KR+Defense+Colony,+Virgonagar,+Chimasandra,+Karnataka+560049';
const YOUTUBE_LINK = 'https://youtube.com/@educropblr?si=UbiaZohs1gdn3jsl';
const INSTAGRAM_LINK = 'https://www.instagram.com/educropblr';

const YouTubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.112.552 4.088 1.516 5.802L0 24l6.389-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.007-1.37l-.36-.213-3.724.871.941-3.638-.234-.374A9.818 9.818 0 1112 21.818z" />
  </svg>
);

const CHANNELS = [
  { label: 'Call us', value: PHONE_DISPLAY, href: PHONE_LINK, Icon: Phone },
  { label: 'Chat on WhatsApp', value: PHONE_DISPLAY, href: WHATSAPP_LINK, Icon: MessageCircle, external: true },
  { label: 'Email us', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
];

const NEXT_STEPS = [
  { title: 'We get back to you', text: 'A specialist reaches out on the channel you prefer.' },
  { title: 'Live demo', text: 'A walkthrough tailored to your school’s size and workflows.' },
  { title: 'Go live in 7 days', text: 'We move your data and train your staff.' },
];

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

const ContactPage = () => {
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
  const prefill = useLocation().state || {};
  const [formData, setFormData] = useState({
    organizationName: '',
    mailId: '',
    contactPerson: '',
    contactNo: '',
    studentCount: prefill.studentCount || '',
    message: prefill.message || ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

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
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;
    let newErrors = {};

    // Validate Email (must contain @)
    if (!formData.mailId.includes('@')) {
      newErrors.mailId = 'Email must contain an "@" symbol.';
      valid = false;
    }

    if (valid) {
      setIsSubmitting(true);
      const data = new FormData();
      data.append("access_key", "3349808f-3514-47c2-bf3e-a76869d002a2");
      data.append("Organization Name", formData.organizationName);
      data.append("Mail ID", formData.mailId);
      data.append("Contact Person", formData.contactPerson);
      data.append("Contact No", formData.contactNo);
      data.append("Student Count", formData.studentCount);
      data.append("Message", formData.message);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      })
        .then(res => res.json())
        .then(resData => {
          setIsSubmitting(false);
          if (resData.success) {
            setIsSubmitted(true);
            setTimeout(() => {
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
            console.error("Submission failed:", resData);
          }
        })
        .catch(err => {
          setIsSubmitting(false);
          console.error("Form submission error:", err);
        });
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
    const waUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent(fullMessage)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="contact-page">
      {/* ── Hero + quick channels ── */}
      <section className="cx-hero">
        <span className="cx-hero-dots" aria-hidden="true" />
        <div className="cx-wrap">
          <div className="cx-hero-copy reveal-on-scroll">
            <span className="cx-eyebrow">Contact us</span>
            <h1 className="cx-title">Let’s talk about <span>your school</span></h1>
            <p className="cx-lead">
              Book a free demo, ask about pricing or get help with the app — the EduCrop team is one message away.
            </p>
          </div>

          <div className="cx-channels reveal-on-scroll stagger-1">
            {CHANNELS.map((ch) => {
              const ChannelIcon = ch.Icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  className="cx-channel"
                  {...(ch.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="cx-channel-icon"><ChannelIcon size={22} /></span>
                  <span className="cx-channel-text">
                    <small>{ch.label}</small>
                    <b>{ch.value}</b>
                  </span>
                  <ArrowUpRight size={18} className="cx-channel-arrow" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Demo panel + form ── */}
      <section className="cx-main">
        <div className="cx-wrap">
          <div className="cx-card reveal-on-scroll">
            <aside className="cx-panel">
              <span className="cx-panel-glow" aria-hidden="true" />
              <h2>Book your free demo</h2>
              <p className="cx-panel-lead">
                Tell us a little about your school and we’ll set up a walkthrough with your own workflows.
              </p>

              <ol className="cx-steps">
                {NEXT_STEPS.map((s, i) => (
                  <li key={s.title}>
                    <span className="cx-step-num">{i + 1}</span>
                    <span>
                      <b>{s.title}</b>
                      <small>{s.text}</small>
                    </span>
                  </li>
                ))}
              </ol>

              <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="cx-address">
                <span className="cx-address-icon"><MapPin size={18} /></span>
                <span>
                  <b>Visit us</b>
                  <small>88, KR Defense Colony, Virgonagar, Chimasandra, Karnataka 560049</small>
                </span>
              </a>

              <div className="cx-social">
                <span>Follow EduCrop</span>
                <a href={YOUTUBE_LINK} target="_blank" rel="noopener noreferrer" aria-label="EduCrop on YouTube"><YouTubeIcon /></a>
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" aria-label="EduCrop on Instagram"><InstagramIcon /></a>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="EduCrop on WhatsApp"><WhatsAppIcon size={17} /></a>
              </div>
            </aside>

            <div className="cx-form-side">
              {isSubmitted ? (
                <div className="cx-success">
                  <span className="cx-success-icon"><CheckCircle size={40} /></span>
                  <h3>Message sent!</h3>
                  <p>Thank you for reaching out to EduCrop. Our team will review your enquiry and get back to you shortly.</p>
                  <button type="button" className="cx-btn cx-btn--ghost" onClick={() => setIsSubmitted(false)}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="cx-form" onSubmit={handleSubmit}>
                  <div className="cx-form-head">
                    <h3>Send us a message</h3>
                    <p>Fields marked <span className="cx-req">*</span> are required.</p>
                  </div>

                  <div className="cx-row">
                    <div className="cx-field">
                      <label htmlFor="organizationName">School / college name <span className="cx-req">*</span></label>
                      <input id="organizationName" type="text" name="organizationName" placeholder="e.g. Sunrise Public School" value={formData.organizationName} onChange={handleInputChange} required />
                    </div>
                    <div className="cx-field">
                      <label htmlFor="contactPerson">Your full name <span className="cx-req">*</span></label>
                      <input id="contactPerson" type="text" name="contactPerson" placeholder="Your name" value={formData.contactPerson} onChange={handleInputChange} required />
                    </div>
                  </div>

                  <div className="cx-row">
                    <div className="cx-field">
                      <label htmlFor="mailId">Email address <span className="cx-req">*</span></label>
                      <input id="mailId" type="email" name="mailId" placeholder="yourname@gmail.com" value={formData.mailId} onChange={handleInputChange} required />
                      {errors.mailId && <span className="cx-error">{errors.mailId}</span>}
                    </div>
                    <div className="cx-field">
                      <label htmlFor="contactNo">Phone number <span className="cx-req">*</span></label>
                      <input id="contactNo" type="tel" name="contactNo" placeholder="10-digit mobile number" value={formData.contactNo} onChange={handleInputChange} required />
                    </div>
                  </div>

                  <div className="cx-field">
                    <label htmlFor="studentCount">Number of students <span className="cx-req">*</span></label>
                    <input id="studentCount" type="text" name="studentCount" inputMode="numeric" placeholder="e.g. 800" value={formData.studentCount} onChange={handleInputChange} required />
                  </div>

                  <div className="cx-field">
                    <label htmlFor="message">How can we help?</label>
                    <textarea id="message" name="message" rows="4" placeholder="A demo, pricing, or a question about the app…" value={formData.message} onChange={handleInputChange} />
                  </div>

                  <div className="cx-actions">
                    <button type="submit" className="cx-btn cx-btn--primary" disabled={isSubmitting}>
                      <Send size={17} /> {isSubmitting ? 'Sending…' : 'Send message'}
                    </button>
                    <button type="button" className="cx-btn cx-btn--outline" onClick={handleWhatsAppSend}>
                      <WhatsAppIcon size={17} /> Send on WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="cx-faq">
        <div className="cx-wrap cx-faq-grid">
          <div className="cx-faq-intro reveal-on-scroll">
            <span className="cx-eyebrow">FAQ</span>
            <h2 className="cx-faq-title">Questions schools ask us</h2>
            <p>Quick answers about onboarding, security, the parent app and support.</p>
            <div className="cx-faq-help">
              <b>Still curious?</b>
              <small>Ask us anything on WhatsApp — a real person will reply.</small>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="cx-btn cx-btn--primary">
                <WhatsAppIcon size={17} /> Chat with us
              </a>
            </div>
          </div>

          <div className="cx-accordion reveal-on-scroll stagger-1">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={faq.question} className={`cx-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button type="button" className="cx-faq-q" onClick={() => toggleFaq(index)} aria-expanded={isOpen}>
                    <span className="cx-faq-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="cx-faq-text">{faq.question}</span>
                    <span className="cx-faq-toggle" aria-hidden="true">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
                  </button>
                  <div className={`cx-faq-a ${isOpen ? 'is-open' : ''}`}>
                    <div className="cx-faq-a-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LandingFooter />
    </div>
  );
};

/*
 * Keyed by the navigation entry, so arriving again from the price calculator
 * (even while already on /contact) re-reads the pre-filled quote details.
 */
const Contact = () => {
  const location = useLocation();
  return <ContactPage key={location.key} />;
};

export default Contact;
