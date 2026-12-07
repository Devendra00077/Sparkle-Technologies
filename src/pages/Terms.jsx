
{/* FILE: src/pages/Terms.jsx */}

import {
  FileText,
  Scale,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import "./Terms.css";

const termsSections = [
  {
    icon: FileText,
    title: "1. Acceptance of Terms",
    content:
      "By accessing or using the Sparkle Technologies website, you agree to follow the terms and conditions described on this page. If you do not agree, please discontinue using the website.",
  },
  {
    icon: Scale,
    title: "2. Website Usage",
    content:
      "You agree to use this website only for lawful purposes. You must not attempt to damage, disrupt, misuse or gain unauthorized access to the website or its systems.",
  },
  {
    icon: ShieldCheck,
    title: "3. Intellectual Property",
    content:
      "Website content, branding, graphics and design elements may be protected by intellectual property laws. You may not reproduce or distribute protected content without appropriate permission.",
  },
  {
    icon: AlertCircle,
    title: "4. Accuracy of Information",
    content:
      "We aim to provide accurate information on this website. However, we do not guarantee that all content is complete, current or free from errors.",
  },
];

export default function Terms() {
  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="container">
          <span className="section-eyebrow">LEGAL INFORMATION</span>

          <h1>
            Terms & <span>Conditions</span>
          </h1>

          <p>
            Please review the terms that apply when accessing
            and using the Sparkle Technologies website.
          </p>
        </div>
      </section>

      <section className="terms-content-section">
        <div className="container terms-container">
          <div className="terms-intro">
            <div className="terms-intro-icon">
              <FileText size={30} />
            </div>

            <div>
              <h2>Website Terms of Use</h2>
              <p>
                These terms describe the general conditions for
                using our website and its publicly available content.
              </p>
            </div>
          </div>

          <div className="terms-sections">
            {termsSections.map((section) => {
              const Icon = section.icon;

              return (
                <article className="terms-card" key={section.title}>
                  <div className="terms-card-icon">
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

          <div className="terms-extra">
            <h3>5. Third-Party Links</h3>
            <p>
              This website may contain links to external websites.
              We do not control and are not responsible for their
              content, services or policies.
            </p>

            <h3>6. Limitation of Liability</h3>
            <p>
              To the extent permitted by applicable law, we are not
              responsible for losses arising from the use of this
              website or temporary website unavailability.
            </p>

            <h3>7. Changes to These Terms</h3>
            <p>
              We may update these terms when necessary. Updated
              terms will be published on this page.
            </p>

            <h3>8. Contact Information</h3>
            <p>
              For questions about these terms, contact us at
              hello@sparkletechnologies.com.
            </p>
          </div>

          <div className="terms-disclaimer">
            <strong>Important:</strong> This is sample website content,
            not legal advice. Have the terms reviewed and customized
            for your actual business before publishing.
          </div>
        </div>
      </section>
    </main>
  );
}
