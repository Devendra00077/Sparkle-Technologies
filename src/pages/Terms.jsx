
// File: FRONTEND/src/pages/Terms.jsx
// Last Updated: 08 December 2026

import React from "react";
import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";
import "./Terms.css";

const Terms = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing or using the Sparkle Technologies website, you agree to these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using our website.",
    },
    {
      title: "2. Our Services",
      content:
        "Sparkle Technologies provides technology-related services, which may include web development, mobile application development, software solutions, UI/UX design, cloud solutions, and other digital services. The exact scope, timeline, and pricing of any project will be agreed upon separately.",
    },
    {
      title: "3. Website Usage",
      content:
        "You agree to use this website only for lawful purposes. You must not attempt to disrupt website operations, gain unauthorized access, introduce malicious code, or use the website in a way that could harm others.",
    },
    {
      title: "4. Intellectual Property",
      content:
        "Unless otherwise stated, the content, branding, graphics, design, and materials displayed on this website belong to Sparkle Technologies or their respective owners. You may not reproduce, distribute, or commercially use these materials without prior permission.",
    },
    {
      title: "5. Project Agreements and Payments",
      content:
        "Project requirements, deliverables, payment schedules, revisions, and deadlines will be defined in a separate proposal, quotation, or agreement where applicable. Any project-specific terms agreed in writing will govern that engagement.",
    },
    {
      title: "6. Client Responsibilities",
      content:
        "Clients are responsible for providing accurate project information, required content, feedback, approvals, and any materials needed to complete agreed work. Delays in receiving these items may affect project timelines.",
    },
    {
      title: "7. Third-Party Services",
      content:
        "Some projects or website features may involve third-party tools, platforms, hosting providers, or services. Their availability and use may be subject to separate terms and policies set by those providers.",
    },
    {
      title: "8. Limitation of Liability",
      content:
        "To the extent permitted by applicable law, Sparkle Technologies will not be liable for indirect, incidental, or consequential losses arising from the use of this website. Nothing in these terms excludes liability that cannot legally be excluded.",
    },
    {
      title: "9. External Links",
      content:
        "Our website may include links to external websites for convenience. We do not control and are not responsible for the content, security, or practices of those websites.",
    },
    {
      title: "10. Changes to These Terms",
      content:
        "We may revise these Terms and Conditions when necessary. Updated terms will be published on this page with a revised date. Continued use of the website after changes are published indicates acceptance of the updated terms, to the extent permitted by law.",
    },
    {
      title: "11. Governing Law",
      content:
        "These terms are subject to applicable laws and regulations. Any governing-law or dispute-resolution arrangements for a specific project may be set out in the separate agreement for that project.",
    },
    {
      title: "12. Contact Us",
      content:
        "If you have questions about these Terms and Conditions, please contact our team through the Contact page on this website.",
    },
  ];

  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="terms-hero-glow" />

        <div className="terms-container terms-hero-content">
          <div className="terms-icon">
            <FileText size={34} />
          </div>

          <span className="terms-eyebrow">PLEASE READ CAREFULLY</span>

          <h1>
            Terms & <span>Conditions</span>
          </h1>

          <p>
            These terms explain the conditions for using the Sparkle
            Technologies website and engaging with our services.
          </p>

          <span className="terms-updated">
            Last Updated: December 08, 2026
          </span>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="terms-container terms-layout">
          <aside className="terms-sidebar">
            <span className="terms-sidebar-label">ON THIS PAGE</span>

            {sections.map((section, index) => (
              <a
                href={`#terms-section-${index}`}
                key={section.title}
              >
                {section.title}
              </a>
            ))}
          </aside>

          <div className="terms-document">
            <div className="terms-intro">
              <h2>Welcome to Sparkle Technologies</h2>
              <p>
                Thank you for visiting our website. These Terms and
                Conditions outline the general rules and expectations
                associated with using our website and exploring our
                services. Please review them before proceeding.
              </p>
            </div>

            {sections.map((section, index) => (
              <article
                className="terms-section"
                id={`terms-section-${index}`}
                key={section.title}
              >
                <h3>{section.title}</h3>
                <p>{section.content}</p>
              </article>
            ))}

            <div className="terms-contact-box">
              <div>
                <h3>Need clarification?</h3>
                <p>
                  Get in touch with our team if you have questions about
                  these terms.
                </p>
              </div>

              <Link to="/contact" className="terms-contact-link">
                Contact Us <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Terms;
