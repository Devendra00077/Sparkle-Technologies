
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import "./Contact.css";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@sparkletechnologies.com",
    link: "mailto:hello@sparkletechnologies.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 00000 00000",
    link: "tel:+910000000000",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "India",
    link: "#",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Monday - Friday, 9 AM - 6 PM",
    link: "#",
  },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your inquiry has been submitted.");
    e.target.reset();
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <span className="section-eyebrow">CONTACT US</span>
          <h1>
            Let's Build Something <span>Great Together.</span>
          </h1>
          <p>
            Have an idea or project in mind? Let's discuss how we can
            help turn your vision into reality.
          </p>
        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container contact-layout">
          <div className="contact-info">
            <SectionTitle
              eyebrow="GET IN TOUCH"
              title="We'd Love to Hear From You"
              description="Reach out to us for project inquiries, partnerships, or any questions."
              align="left"
            />

            <div className="contact-details">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.link}
                    className="contact-detail"
                    key={item.title}
                  >
                    <div className="contact-detail-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="contact-note">
              <MessageCircle size={22} />
              <div>
                <h3>Let's Start a Conversation</h3>
                <p>
                  Tell us about your goals. We'll get back to you
                  to discuss the next steps.
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <h2>Send Us a Message</h2>
              <p>Fill out the form and we'll be in touch.</p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Interested Service *</label>
                  <select id="service" name="service" required defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>Web Development</option>
                    <option>Mobile App Development</option>
                    <option>UI/UX Design</option>
                    <option>Cloud Solutions</option>
                    <option>AI Solutions</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is your project about?"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message <Send size={17} />
              </button>

              <p className="form-disclaimer">
                This is a frontend demo form. Messages are not sent
                to a server yet.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
