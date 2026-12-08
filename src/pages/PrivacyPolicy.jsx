
// File: FRONTEND/src/pages/PrivacyPolicy.jsx
// Last Updated: 08 December 2026

import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      content:
        "We may collect information that you voluntarily provide when contacting us, requesting a service, or submitting an inquiry. This may include your name, email address, phone number, company name, and project details.",
    },
    {
      title: "2. How We Use Your Information",
      content:
        "We use the information we collect to respond to inquiries, provide our services, communicate project updates, improve our website, and maintain business relationships.",
    },
    {
      title: "3. Data Protection",
      content:
        "We take reasonable measures to protect the information shared with us against unauthorized access, alteration, disclosure, or destruction. However, no method of internet transmission or electronic storage is completely secure.",
    },
    {
      title: "4. Sharing of Information",
      content:
        "We do not sell your personal information. We may share information with trusted service providers when necessary to operate our business or deliver requested services, subject to appropriate safeguards.",
    },
    {
      title: "5. Cookies and Website Analytics",
      content:
        "Our website may use cookies or similar technologies to improve website functionality and understand how visitors interact with our pages. You can manage cookies through your browser settings.",
    },
    {
      title: "6. Third-Party Links",
      content:
        "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those external websites. We encourage you to review their privacy policies.",
    },
    {
      title: "7. Your Privacy Rights",
      content:
        "Depending on applicable laws, you may have rights to request access to, correction of, or deletion of your personal information. You may contact us to make a privacy-related request.",
    },
    {
      title: "8. Changes to This Policy",
      content:
        "We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.",
    },
    {
      title: "9. Contact Us",
      content:
        "If you have questions about this Privacy Policy or how your information is handled, please contact us through our Contact page.",
    },
  ];

  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="privacy-hero-glow" />

        <div className="privacy-container privacy-hero-content">
          <div className="privacy-icon">
            <ShieldCheck size={34} />
          </div>

          <span className="privacy-eyebrow">YOUR PRIVACY MATTERS</span>

          <h1>
            Privacy <span>Policy</span>
          </h1>

          <p>
            Transparency and trust are important to us. Learn how Sparkle
            Technologies collects, uses, and protects your information.
          </p>

          <span className="privacy-updated">
            Last Updated: December 08, 2026
          </span>
        </div>
      </section>

      <section className="privacy-content-section">
        <div className="privacy-container privacy-layout">
          <aside className="privacy-sidebar">
            <span className="privacy-sidebar-label">ON THIS PAGE</span>

            {sections.map((section, index) => (
              <a
                href={`#privacy-section-${index}`}
                key={section.title}
              >
                {section.title}
              </a>
            ))}
          </aside>

          <div className="privacy-document">
            <div className="privacy-intro">
              <h2>Our Commitment to Your Privacy</h2>
              <p>
                Sparkle Technologies respects your privacy and is committed
                to handling your personal information responsibly. This
                policy explains our general approach to information
                collected through our website and business communications.
              </p>
            </div>

            {sections.map((section, index) => (
              <article
                className="privacy-section"
                id={`privacy-section-${index}`}
                key={section.title}
              >
                <h3>{section.title}</h3>
                <p>{section.content}</p>
              </article>
            ))}

            <div className="privacy-contact-box">
              <div>
                <h3>Have a privacy-related question?</h3>
                <p>
                  Our team is happy to help with your questions and
                  concerns.
                </p>
              </div>

              <Link to="/contact" className="privacy-contact-link">
                Contact Us <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
