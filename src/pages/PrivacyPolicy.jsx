
{/* FILE: src/pages/PrivacyPolicy.jsx */}

import { ShieldCheck, Lock, Eye, Database } from "lucide-react";

import "./PrivacyPolicy.css";

const policySections = [
  {
    icon: Database,
    title: "1. Information We Collect",
    content:
      "When you contact us through our website, you may provide information such as your name, email address, phone number and project details.",
  },
  {
    icon: Eye,
    title: "2. How We Use Your Information",
    content:
      "Information submitted through our contact forms may be used to respond to inquiries, understand project requirements and communicate with you.",
  },
  {
    icon: Lock,
    title: "3. Data Protection",
    content:
      "We aim to protect submitted information using appropriate security practices. However, no method of online transmission or storage is completely secure.",
  },
  {
    icon: ShieldCheck,
    title: "4. Information Sharing",
    content:
      "We do not intend to sell personal information. Information may be shared when necessary to provide a requested service or comply with applicable legal requirements.",
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="privacy-page">
      <section className="privacy-hero">
        <div className="container">
          <span className="section-eyebrow">LEGAL INFORMATION</span>
          <h1>
            Privacy <span>Policy</span>
          </h1>
          <p>
            Your privacy matters. Learn how information may be
            collected, used and protected when you visit our website.
          </p>
        </div>
      </section>

      <section className="privacy-content-section">
        <div className="container privacy-container">
          <div className="privacy-intro">
            <div className="privacy-main-icon">
              <ShieldCheck size={30} />
            </div>

            <div>
              <h2>Your Privacy Is Important</h2>
              <p>
                This page explains the general privacy practices
                intended for the Sparkle Technologies website.
              </p>
            </div>
          </div>

          <div className="privacy-sections">
            {policySections.map((section) => {
              const Icon = section.icon;

              return (
                <article className="privacy-card" key={section.title}>
                  <div className="privacy-card-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3>{section.title}</h3>
                    <p>{section.content}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="privacy-extra">
            <h3>5. Cookies and Website Usage</h3>
            <p>
              Our website may use cookies or similar technologies
              to improve website functionality and user experience.
              Any actual tracking tools should be disclosed here.
            </p>

            <h3>6. External Links</h3>
            <p>
              Our website may contain links to third-party websites.
              We are not responsible for their privacy practices
              or content.
            </p>

            <h3>7. Policy Updates</h3>
            <p>
              This policy may be updated as website features,
              business practices or applicable requirements change.
            </p>

            <h3>8. Contact Us</h3>
            <p>
              If you have questions about this Privacy Policy,
              contact us at hello@sparkletechnologies.com.
            </p>
          </div>

          <div className="privacy-disclaimer">
            <strong>Important:</strong> This is a sample policy for
            website development. Review and customize it according
            to your actual data collection practices and applicable laws
            before publishing.
          </div>
        </div>
      </section>
    </main>
  );
}
