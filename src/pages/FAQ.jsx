
// File: FRONTEND/src/pages/FAQ.jsx
// Last Updated: 08 December 2026

import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, ArrowRight, MessageCircle } from "lucide-react";
import "./FAQ.css";

const faqGroups = [
  {
    title: "General Questions",
    questions: [
      {
        question: "What does Sparkle Technologies do?",
        answer:
          "Sparkle Technologies focuses on digital solutions including website development, mobile application development, custom software, UI/UX design, cloud solutions, and AI-powered services.",
      },
      {
        question: "What types of businesses do you work with?",
        answer:
          "We aim to work with startups, small businesses, and growing organizations across different industries. Our solutions are planned around each project's goals and requirements.",
      },
      {
        question: "Can I discuss an idea before starting a project?",
        answer:
          "Absolutely. You can contact our team to discuss your idea, goals, and requirements before deciding on the next steps.",
      },
    ],
  },
  {
    title: "Services & Development",
    questions: [
      {
        question: "What types of websites can you develop?",
        answer:
          "We can help plan and develop business websites, portfolio websites, landing pages, e-commerce experiences, and custom web applications based on project requirements.",
      },
      {
        question: "Do you develop mobile applications?",
        answer:
          "Mobile application development is one of our service areas. The platform, features, and technical approach depend on your application requirements.",
      },
      {
        question: "Can you build custom software for my business?",
        answer:
          "Yes. Custom software solutions can be planned around your business workflows, operational needs, and specific functionality requirements.",
      },
      {
        question: "Can you redesign an existing website?",
        answer:
          "Yes. An existing website can be reviewed for design, usability, responsiveness, and performance before planning a suitable redesign.",
      },
    ],
  },
  {
    title: "Pricing & Project Timeline",
    questions: [
      {
        question: "How much does a website or application cost?",
        answer:
          "Project costs depend on scope, features, complexity, integrations, and timeline. Contact us with your requirements to discuss an appropriate estimate.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Timelines vary depending on the project's size and complexity. A clearer estimate can be discussed after understanding your requirements.",
      },
      {
        question: "Do you provide project updates?",
        answer:
          "Project communication and update frequency can be discussed and agreed upon during the planning stage.",
      },
    ],
  },
  {
    title: "Support & Careers",
    questions: [
      {
        question: "Do you provide support after project delivery?",
        answer:
          "Support and maintenance requirements can be discussed as part of your project scope and delivery plan.",
      },
      {
        question: "How can I apply for a career opportunity?",
        answer:
          "Visit our Careers page to explore career interest areas and contact us with your resume and professional details.",
      },
      {
        question: "How can I contact your team?",
        answer:
          "You can use our Contact page to share your project requirements or general inquiry. Our team can then review your message and respond.",
      },
    ],
  },
];

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState("0-0");

  const toggleQuestion = (id) => {
    setOpenQuestion((current) => (current === id ? null : id));
  };

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-container faq-hero-content">
          <span className="faq-eyebrow">HELP & INFORMATION</span>
          <h1>
            Frequently Asked
            <span> Questions.</span>
          </h1>
          <p>
            Find answers to common questions about our services, project
            process, pricing, and how to get started with Sparkle Technologies.
          </p>
          <a href="#faq-content" className="faq-primary-btn">
            Find Your Answer <ArrowRight size={18} />
          </a>
        </div>
        <div className="faq-hero-orb faq-orb-one" />
        <div className="faq-hero-orb faq-orb-two" />
      </section>

      <section className="faq-content-section" id="faq-content">
        <div className="faq-container">
          <div className="faq-section-heading">
            <span className="faq-eyebrow">GOT QUESTIONS?</span>
            <h2>Everything You Need to Know</h2>
            <p>
              Browse the questions below. Select any question to view its
              answer.
            </p>
          </div>

          <div className="faq-groups">
            {faqGroups.map((group, groupIndex) => (
              <div className="faq-group" key={group.title}>
                <h3 className="faq-group-title">{group.title}</h3>

                <div className="faq-list">
                  {group.questions.map((item, questionIndex) => {
                    const questionId = `${groupIndex}-${questionIndex}`;
                    const isOpen = openQuestion === questionId;

                    return (
                      <article
                        className={`faq-item ${isOpen ? "active" : ""}`}
                        key={item.question}
                      >
                        <button
                          className="faq-question"
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleQuestion(questionId)}
                        >
                          <span>{item.question}</span>
                          <span className="faq-toggle-icon">
                            {isOpen ? (
                              <Minus size={19} />
                            ) : (
                              <Plus size={19} />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="faq-answer">
                            <p>{item.answer}</p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-contact-section">
        <div className="faq-container faq-contact-content">
          <div className="faq-contact-icon">
            <MessageCircle size={30} />
          </div>
          <span className="faq-eyebrow">STILL HAVE QUESTIONS?</span>
          <h2>Can't Find the Answer You're Looking For?</h2>
          <p>
            Tell us what you'd like to know. We're happy to help you understand
            our services and explore your project requirements.
          </p>
          <Link to="/contact" className="faq-primary-btn">
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default FAQ;
