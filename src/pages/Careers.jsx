
// File: FRONTEND/src/pages/Careers.jsx
// Last Updated: 08 December 2026

import { Link } from "react-router-dom";
import {
  Users,
  Lightbulb,
  TrendingUp,
  HeartHandshake,
  Code2,
  Palette,
  BriefcaseBusiness,
  ArrowRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import "./Careers.css";

const benefits = [
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Explore new technologies, develop your skills, and keep learning through meaningful projects.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description:
      "Work with people who value teamwork, open communication, and sharing ideas.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description:
      "Build your experience through challenging work and opportunities to take ownership.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Environment",
    description:
      "Be part of a respectful environment where contributions and fresh perspectives matter.",
  },
];

const roles = [
  {
    icon: Code2,
    title: "Frontend Developer",
    type: "Career Interest",
    description:
      "Build responsive and engaging user interfaces using modern frontend technologies.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    icon: Code2,
    title: "Backend Developer",
    type: "Career Interest",
    description:
      "Develop application logic, APIs, and reliable backend systems.",
    skills: ["Node.js", "Python", "Databases", "APIs"],
  },
  {
    icon: Palette,
    title: "UI/UX Designer",
    type: "Career Interest",
    description:
      "Create intuitive digital experiences through research, wireframes, and interface design.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
  },
  {
    icon: BriefcaseBusiness,
    title: "Digital Marketing Specialist",
    type: "Career Interest",
    description:
      "Support digital growth through content, marketing strategy, and online campaigns.",
    skills: ["SEO", "Content", "Analytics", "Marketing"],
  },
];

const hiringSteps = [
  {
    number: "01",
    title: "Share Your Profile",
    description: "Send us your resume and a short introduction.",
  },
  {
    number: "02",
    title: "Initial Discussion",
    description: "We learn about your experience, interests, and goals.",
  },
  {
    number: "03",
    title: "Skills Evaluation",
    description: "We discuss your relevant skills and practical experience.",
  },
  {
    number: "04",
    title: "Next Steps",
    description: "We communicate the outcome and possible next steps.",
  },
];

function Careers() {
  const applicationEmail = "careers@sparkletechnologies.com";

  return (
    <main className="careers-page">
      <section className="careers-hero">
        <div className="careers-container careers-hero-content">
          <span className="careers-eyebrow">CAREERS AT SPARKLE TECHNOLOGIES</span>
          <h1>
            Build Your Future.
            <span> Create What's Next.</span>
          </h1>
          <p>
            Great technology starts with great people. Bring your ideas,
            curiosity, and passion for innovation to a team that believes in
            building meaningful digital experiences.
          </p>
          <a href="#opportunities" className="careers-primary-btn">
            Explore Career Areas <ArrowRight size={18} />
          </a>
        </div>
        <div className="careers-hero-circle careers-circle-one" />
        <div className="careers-hero-circle careers-circle-two" />
      </section>

      <section className="careers-intro-section">
        <div className="careers-container careers-intro-grid">
          <div>
            <span className="careers-eyebrow">GROW WITH US</span>
            <h2>Bring Your Talent. Make an Impact.</h2>
          </div>
          <p>
            At Sparkle Technologies, we believe that people grow when they
            have opportunities to explore, create, and contribute. We value
            fresh ideas, practical thinking, and a passion for solving
            problems through technology.
          </p>
        </div>
      </section>

      <section className="careers-benefits-section">
        <div className="careers-container">
          <div className="careers-section-heading">
            <span className="careers-eyebrow">LIFE AT SPARKLE</span>
            <h2>A Place to Learn, Create & Grow</h2>
            <p>
              We aim to create an environment where people can do meaningful
              work and continue developing professionally.
            </p>
          </div>

          <div className="careers-benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article className="careers-benefit-card" key={benefit.title}>
                  <div className="careers-card-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="careers-opportunities-section" id="opportunities">
        <div className="careers-container">
          <div className="careers-section-heading">
            <span className="careers-eyebrow">EXPLORE YOUR POTENTIAL</span>
            <h2>Career Areas</h2>
            <p>
              Explore the areas where your skills and interests could
              contribute to our digital projects.
            </p>
          </div>

          <div className="careers-roles-grid">
            {roles.map((role) => {
              const Icon = role.icon;

              return (
                <article className="careers-role-card" key={role.title}>
                  <div className="careers-role-top">
                    <div className="careers-card-icon">
                      <Icon size={25} />
                    </div>
                    <span className="careers-role-type">{role.type}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                  <div className="careers-skill-tags">
                    {role.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                  <a
                    className="careers-role-link"
                    href={`mailto:${applicationEmail}?subject=${encodeURIComponent(
                      `Career Interest - ${role.title}`
                    )}`}
                  >
                    Express Interest <ArrowRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="careers-note">
            These are career interest areas, not confirmed active vacancies.
            Contact us to ask about current opportunities.
          </p>
        </div>
      </section>

      <section className="careers-process-section">
        <div className="careers-container">
          <div className="careers-section-heading">
            <span className="careers-eyebrow">HOW IT WORKS</span>
            <h2>Our Application Process</h2>
            <p>
              A simple introduction helps us understand your background and
              explore possible opportunities together.
            </p>
          </div>

          <div className="careers-process-grid">
            {hiringSteps.map((step) => (
              <article className="careers-process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <CheckCircle2 size={20} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-cta-section">
        <div className="careers-container careers-cta-content">
          <div className="careers-cta-icon">
            <Mail size={30} />
          </div>
          <span className="careers-eyebrow">LET'S CONNECT</span>
          <h2>Don't See Your Role? We'd Still Love to Hear From You.</h2>
          <p>
            Share your resume, skills, and the kind of work you're interested
            in. Our team can review your profile for possible opportunities.
          </p>
          <a
            href={`mailto:${applicationEmail}?subject=${encodeURIComponent(
              "Career Inquiry"
            )}`}
            className="careers-primary-btn"
          >
            Send Your Profile <ArrowRight size={18} />
          </a>
          <span className="careers-email-note">
            {applicationEmail}
          </span>
        </div>
      </section>
    </main>
  );
}

export default Careers;
