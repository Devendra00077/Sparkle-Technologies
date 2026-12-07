
import {
  Target,
  Eye,
  Lightbulb,
  ShieldCheck,
  Users,
  Rocket,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";

import "./About.css";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We explore new ideas and technologies to create smarter solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "We focus on reliable, secure and high-quality digital products.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We believe great results come from teamwork and communication.",
  },
  {
    icon: Rocket,
    title: "Growth",
    description: "We build solutions that support long-term business growth.",
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <span>ABOUT SPARKLE TECHNOLOGIES</span>
          <h1>Technology With Purpose. Innovation With Impact.</h1>
          <p>
            We transform business ideas into meaningful digital
            experiences through technology and creativity.
          </p>
        </div>
      </section>

      <section className="about-intro section-padding">
        <div className="container about-intro-grid">
          <div>
            <SectionTitle
              eyebrow="WHO WE ARE"
              title="Building Digital Solutions For Tomorrow"
              description="Sparkle Technologies is a technology-focused company concept dedicated to helping businesses build their digital presence and solve real-world challenges."
              align="left"
            />

            <p className="about-description">
              From web development to modern digital experiences,
              our approach combines creativity, technology and
              a commitment to delivering meaningful results.
            </p>

            <Button href="/contact">Work With Us</Button>
          </div>

          <div className="about-intro-visual">
            <div className="about-intro-icon">
              <Lightbulb size={55} />
            </div>
            <h3>Ideas Into Reality</h3>
            <p>Creating technology that makes a difference.</p>
          </div>
        </div>
      </section>

      <section className="mission-section section-padding">
        <div className="container mission-grid">
          <article className="mission-card">
            <div className="mission-icon">
              <Target size={30} />
            </div>
            <h2>Our Mission</h2>
            <p>
              To deliver innovative, reliable and user-focused
              digital solutions that help businesses achieve
              their goals.
            </p>
          </article>

          <article className="mission-card">
            <div className="mission-icon">
              <Eye size={30} />
            </div>
            <h2>Our Vision</h2>
            <p>
              To become a trusted technology partner by creating
              meaningful digital experiences and embracing
              continuous innovation.
            </p>
          </article>
        </div>
      </section>

      <section className="values-section section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="WHAT DRIVES US"
            title="Our Core Values"
            description="The principles that guide our thinking, decisions and work."
          />

          <div className="values-grid">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className="value-card" key={value.title}>
                  <div className="value-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-bottom-cta">
        <div className="container">
          <h2>Have an Idea? Let's Make It Happen.</h2>
          <p>Let's work together to create something meaningful.</p>
          <Button href="/contact">Contact Our Team</Button>
        </div>
      </section>
    </main>
  );
}
