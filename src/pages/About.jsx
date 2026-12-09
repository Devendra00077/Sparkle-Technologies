
/* File: FRONTEND/src/pages/About.jsx
   Last Updated: 09 December 2026
*/

import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Lightbulb,
  ShieldCheck,
  Users,
  Code2,
  Rocket,
  CheckCircle2,
} from "lucide-react";
import "./About.css";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We embrace new ideas and modern technologies to create smarter digital solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Trust",
    description:
      "We focus on reliable solutions, transparent communication, and long-term partnerships.",
  },
  {
    icon: Users,
    title: "Client Focused",
    description:
      "Your goals guide our process. We work closely with you at every stage of the journey.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "We keep learning, improving, and adapting to help businesses move forward.",
  },
];

const strengths = [
  "Solutions designed around your business goals",
  "Modern and scalable technology",
  "Clear communication throughout the project",
  "Focus on quality, performance, and user experience",
];

function About() {
  useEffect(() => {
    const page = document.querySelector(".about-page");

    if (!page) return undefined;

    const revealElements = page.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay" />

        <div className="about-container about-hero-content">
          <span className="about-eyebrow">
            ABOUT SPARKLE TECHNOLOGIES
          </span>

          <h1>
            Building Digital Experiences
            <span> That Move Businesses Forward.</span>
          </h1>

          <p>
            We combine creativity, technology, and strategy to help businesses
            transform ideas into meaningful digital solutions.
          </p>

          <div className="about-hero-actions">
            <Link to="/contact" className="about-btn about-btn-primary">
              Let's Talk <ArrowRight size={18} />
            </Link>

            <Link to="/services" className="about-btn about-btn-outline">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="about-hero-decoration" />
      </section>

      {/* Introduction */}
      <section className="about-section about-intro">
        <div className="about-container about-intro-grid">
          <div
            className="about-intro-image"
            data-reveal="from-right"
          >
            <img
              src="/images/about.jpg"
              alt="Sparkle Technologies digital innovation"
            />

            <div className="about-image-caption">
              <Code2 size={24} />
              <span>Technology with Purpose</span>
            </div>
          </div>

          <div
            className="about-intro-content"
            data-reveal="from-left"
          >
            <span className="about-eyebrow">WHO WE ARE</span>

            <h2>
              Turning Ambitious Ideas Into
              <span> Digital Reality.</span>
            </h2>

            <p>
              Sparkle Technologies is focused on building digital experiences
              that help businesses grow, connect with customers, and adapt to
              an evolving digital world.
            </p>

            <p>
              From websites and applications to custom software and modern
              digital solutions, we bring thoughtful design and technology
              together to solve real business challenges.
            </p>

            <ul className="about-check-list">
              {strengths.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="about-text-link">
              Start a Conversation <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-section about-mission-section">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">OUR PURPOSE</span>

            <h2>
              What Drives <span>Us Forward</span>
            </h2>

            <p>
              Our purpose is simple: make technology useful, accessible, and
              meaningful for every business we work with.
            </p>
          </div>

          <div className="about-purpose-marquee">
            <div className="about-purpose-track">
              {[0, 1].map((group) => (
                <div
                  className="about-purpose-group"
                  key={group}
                  aria-hidden={group === 1 ? "true" : undefined}
                >
                  <article className="about-purpose-card">
                    <div className="about-purpose-icon">
                      <Target size={28} />
                    </div>

                    <span className="about-card-label">
                      OUR MISSION
                    </span>

                    <h3>Creating Meaningful Digital Solutions</h3>

                    <p>
                      To deliver thoughtful, reliable, and scalable technology
                      solutions that solve business challenges and create
                      lasting value for our clients.
                    </p>
                  </article>

                  <article className="about-purpose-card about-purpose-card-accent">
                    <div className="about-purpose-icon">
                      <Eye size={28} />
                    </div>

                    <span className="about-card-label">
                      OUR VISION
                    </span>

                    <h3>Making Innovation Work for Everyone</h3>

                    <p>
                      To become a trusted technology partner known for
                      creativity, quality, and helping businesses confidently
                      embrace the digital future.
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-section about-values-section">
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-eyebrow">
              WHAT WE BELIEVE IN
            </span>

            <h2>
              The Values Behind <span>Our Work</span>
            </h2>

            <p>
              The principles that shape our decisions, relationships, and
              every solution we create.
            </p>
          </div>

          <div className="about-values-marquee">
            <div className="about-values-track">
              {[0, 1].map((group) => (
                <div
                  className="about-values-group"
                  key={group}
                  aria-hidden={group === 1 ? "true" : undefined}
                >
                  {values.map((value, index) => {
                    const Icon = value.icon;

                    return (
                      <article
                        className="about-value-card"
                        key={value.title}
                      >
                        <div className="about-value-top">
                          <div className="about-value-icon">
                            <Icon size={25} />
                          </div>

                          <span>0{index + 1}</span>
                        </div>

                        <h3>{value.title}</h3>
                        <p>{value.description}</p>
                      </article>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="about-section about-approach-section">
        <div className="about-container about-approach-grid">
          <div
            className="about-approach-content"
            data-reveal="from-left"
          >
            <span className="about-eyebrow">HOW WE WORK</span>

            <h2>
              A Thoughtful Approach to
              <span> Every Challenge.</span>
            </h2>

            <p>
              Great digital products begin with understanding. We take time to
              learn about your goals, plan the right approach, and build
              solutions with care.
            </p>

            <Link to="/services" className="about-btn about-btn-primary">
              Discover Our Services <ArrowRight size={18} />
            </Link>
          </div>

          <div
            className="about-approach-visual"
            data-reveal="from-right"
          >
            <div className="about-approach-orbit orbit-one" />
            <div className="about-approach-orbit orbit-two" />

            <div className="about-approach-center">
              <Heart size={42} />
              <span>Built With Purpose</span>
            </div>

            <div className="about-floating-icon floating-one">
              <Lightbulb size={23} />
            </div>

            <div className="about-floating-icon floating-two">
              <Code2 size={23} />
            </div>

            <div className="about-floating-icon floating-three">
              <Rocket size={23} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta-section">
        <div
          className="about-container about-cta-content"
          data-reveal="from-bottom"
        >
          <span className="about-eyebrow">
            LET'S BUILD SOMETHING GREAT
          </span>

          <h2>
            Have an Idea?
            <span> Let's Make It Happen.</span>
          </h2>

          <p>
            Tell us what you are planning. Let's explore how the right
            technology can bring your vision to life.
          </p>

          <Link to="/contact" className="about-btn about-btn-light">
            Get in Touch <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;
