
{/* FILE: src/pages/FAQ.jsx */}

import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import "./FAQ.css";

const faqData = [
  {
    question: "What services does Sparkle Technologies provide?",
    answer:
      "We focus on web development, mobile app development, UI/UX design, cloud solutions, AI solutions and other digital technology services.",
  },
  {
    question: "How does the project development process work?",
    answer:
      "Our suggested process includes understanding your requirements, planning the solution, designing the interface, development, testing and deployment.",
  },
  {
    question: "Can you build custom websites and applications?",
    answer:
      "Yes. We can plan custom website and application solutions based on your business requirements and project goals.",
  },
  {
    question: "How much does a website or application cost?",
    answer:
      "The cost depends on project complexity, features, design requirements and development time. Contact us to discuss your project.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the size and complexity of the project. A timeline can be discussed after understanding your requirements.",
  },
  {
    question: "Do you provide support after project delivery?",
    answer:
      "Post-delivery support and maintenance can be discussed and included according to the project requirements.",
  },
  {
    question: "Can I apply for an internship?",
    answer:
      "You can explore the Careers page for sample role listings and contact us to express your interest in internship opportunities.",
  },
  {
    question: "How can I contact Sparkle Technologies?",
    answer:
      "You can reach us through the Contact page using the inquiry form or the contact details listed there.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="container">
          <span className="section-eyebrow">HELP & SUPPORT</span>

          <h1>
            Frequently Asked <span>Questions.</span>
          </h1>

          <p>
            Find answers to common questions about our services,
            development process and working approach.
          </p>

          <Button href="#faq-list">Explore FAQs</Button>
        </div>
      </section>

      <section className="faq-section section-padding" id="faq-list">
        <div className="container faq-layout">
          <div className="faq-intro">
            <SectionTitle
              eyebrow="GOT QUESTIONS?"
              title="We're Here to Help"
              description="Explore the answers below. If you still have questions, feel free to contact our team."
              align="left"
            />

            <div className="faq-help-card">
              <div className="faq-help-icon">
                <MessageCircle size={25} />
              </div>

              <h3>Still Have Questions?</h3>

              <p>
                Can't find the answer you're looking for?
                Send us your question.
              </p>

              <Button href="/contact">Contact Us</Button>
            </div>
          </div>

          <div className="faq-list">
            {faqData.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  className={`faq-item ${isOpen ? "faq-active" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>

                    {isOpen ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </button>

                  {isOpen && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
