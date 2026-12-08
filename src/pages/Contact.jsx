
// File: FRONTEND/src/pages/Contact.jsx
// Last Updated: 08 December 2026

import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [error, setError] = useState("");

  const contactEmail = "info@sparkletechnologies.com";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(
      `New Website Inquiry - ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone || "Not provided"}\n` +
        `Service: ${formData.service || "Not specified"}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-container contact-hero-content">
          <span className="contact-eyebrow">GET IN TOUCH</span>
          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>
          <p>
            Have a project idea, a business challenge, or simply want to
            explore what's possible? We'd love to hear from you.
          </p>
        </div>
        <div className="contact-hero-orb contact-orb-one" />
        <div className="contact-hero-orb contact-orb-two" />
      </section>

      <section className="contact-main-section">
        <div className="contact-container contact-main-grid">
          <div className="contact-info-column">
            <span className="contact-eyebrow">CONTACT INFORMATION</span>
            <h2>Let's Talk About Your Next Big Idea.</h2>
            <p className="contact-info-intro">
              Share your requirements with us. Our team will have a better
              understanding of your needs and the next steps to explore.
            </p>

            <div className="contact-info-list">
              <a
                href={`mailto:${contactEmail}`}
                className="contact-info-card"
              >
                <span className="contact-info-icon">
                  <Mail size={22} />
                </span>
                <span>
                  <strong>Email Us</strong>
                  <small>{contactEmail}</small>
                </span>
              </a>

              <div className="contact-info-card">
                <span className="contact-info-icon">
                  <MapPin size={22} />
                </span>
                <span>
                  <strong>Location</strong>
                  <small>India</small>
                </span>
              </div>

              <div className="contact-info-card">
                <span className="contact-info-icon">
                  <Clock size={22} />
                </span>
                <span>
                  <strong>Working Hours</strong>
                  <small>Monday – Saturday</small>
                </span>
              </div>
            </div>

            <div className="contact-info-note">
              <MessageCircle size={22} />
              <p>
                Not sure where to start? Just tell us about your idea.
                We'll help you explore the possibilities.
              </p>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="contact-eyebrow">SEND US A MESSAGE</span>
              <h2>Tell Us About Your Project</h2>
              <p>Fill in the details below and let's connect.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-service">Service Interested In</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service</option>
                    <option value="Website Development">Website Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Custom Software">Custom Software</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Cloud Solutions">Cloud Solutions</option>
                    <option value="AI Solutions">AI Solutions</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us a little about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {error && (
                <p className="contact-form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="contact-submit-btn">
                Send Message <Send size={17} />
              </button>

              <p className="contact-form-disclaimer">
                Your email application will open with your message prepared.
                Review it and press Send to submit your inquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-bottom-section">
        <div className="contact-container contact-bottom-content">
          <div className="contact-bottom-icon">
            <CheckCircle2 size={29} />
          </div>
          <h2>Every Great Project Starts With a Conversation.</h2>
          <p>
            Let's discuss your goals and find a practical way to bring your
            digital vision to life.
          </p>
          <a href={`mailto:${contactEmail}`} className="contact-bottom-link">
            Email Our Team <Mail size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
