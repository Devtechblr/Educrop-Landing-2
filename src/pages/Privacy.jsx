import { useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Privacy.css';
import LandingFooter from '../components/LandingFooter';

const Privacy = () => {


  useEffect(() => {
    // Enable standard page scrolling
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';

    return () => {
      // Restore dashboard layout overflow
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, []);



  return (
    <div className="privacy-page">
      {/* Main Content */}
      <main className="privacy-main">
        <div className="privacy-container">
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-date">Last Updated: December 25, 2026</p>
          
          <div className="privacy-body">
            <section className="privacy-section">
              <h2>1. Introduction</h2>
              <p>
                Welcome to Educrop. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.
              </p>
            </section>

            <section className="privacy-section">
              <h2>2. Information We Collect</h2>
              <p>
                We collect personal information that you voluntarily provide to us when registering at the Services, expressing an interest in obtaining information about us or our products and services, or otherwise contact us.
              </p>
              <p>
                The personal information we collect depends on the context of your interactions with us and the choices you make, the products and features you use.
              </p>
            </section>

            <section className="privacy-section">
              <h2>3. How We Use Your Information</h2>
              <p>
                We use personal information collected via our Services for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
              </p>
            </section>

            <section className="privacy-section">
              <h2>4. AI Voice Assistant</h2>
              <p>
                The "Talk to us" button on our website lets you speak with an AI voice assistant. You are talking to a computer, not a person, and its answers and price estimates can contain mistakes.
              </p>
              <p>
                Your browser turns your speech into text, and the company that makes your browser may process your voice to do this. We receive the text, not a recording of your voice. The text is processed by Google to prepare the replies. The spoken replies are made by Google or, as a backup, Microsoft. The conversation is kept for a short time so the assistant can follow the conversation.
              </p>
              <p>
                The assistant may ask for your name, role, school, number of students, what you are looking for and your phone number. You can choose not to share any of these. It asks for your phone number so our team can contact you. If you give it, these details are emailed to our team so we can reply to your enquiry. If you do not give it, they are not emailed to our team.
              </p>
              <p>
                You can change your mind at any time by contacting us and asking us to stop contacting you or to delete your details. Please do not share passwords, OTPs, payment details or information about individual children with the assistant.
              </p>
            </section>

            <section className="privacy-section">
              <h2>5. Data Security and Preservation</h2>
              <p>
                We aim to protect your personal information through a system of organizational and technical security measures. We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process.
              </p>
            </section>

            <section className="privacy-section">
              <h2>6. Contact Us</h2>
              <p>
                If you have questions or comments about this policy, you may contact us at support@educrop.com or by mail to Dev Creations and Solutions.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
};

export default Privacy;
