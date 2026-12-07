
{/* FILE: src/pages/Careers.jsx */}

import {
  Users,
  Rocket,
  GraduationCap,
  HeartHandshake,
  BriefcaseBusiness,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";
import "./Careers.css";

const benefits = [
  {
    icon: Rocket,
    title: "Growth Opportunities",
    description:
      "Learn new technologies and develop your professional skills.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Improve your knowledge through practical learning and collaboration.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description:
      "Work together, share ideas and solve meaningful challenges.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Environment",
    description:
      "Build confidence in an environment focused on teamwork and growth.",
  },
];

const openings = [
  {
    title: "Frontend Developer Intern",
    type: "Internship",
    location: "India",
    experience: "Fresher",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend Developer Intern",
    type: "Internship",
    location: "India",
    experience: "Fresher",
    skills: ["Node.js", "Express.js", "MongoDB", "REST API"],
  },
  {
    title: "UI/UX Design Intern",
    type: "Internship",
    location: "India",
    experience: "Fresher",
    skills: ["Figma", "Wireframing", "Prototyping"],
  },
];

export default function Careers() {
  return (
    <main className="careers-page">
      <section className="careers-hero">
        <div className="container">
          <span className="section-eyebrow">CAREERS AT SPARKLE</span>

          <h1>
            Build Your Future. <span>Grow With Us.</span>
          </h1>

          <p>
            Explore opportunities to learn, collaborate and build
            meaningful digital experiences.
          </p>

          <Button href="#openings">Explore Opportunities</Button>
        </div>
      </section>

      <section className="careers-benefits section-padding">
        <div className="container">
          <SectionTitle
            eyebrow="WHY JOIN US"
            title="Grow Your Career With Us"
            description="A workplace should help people learn, contribute and grow professionally."
          />

          <div className="career-benefit-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article className="career-benefit-card" key={benefit.title}>
                  <div className="career-benefit-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="career-openings section-padding" id="openings">
        <div className="container">
          <SectionTitle
            eyebrow="OPPORTUNITIES"
            title="Explore Career Opportunities"
            description="These are sample role listings for the website design. They are not confirmed vacancies."
          />

          <div className="career-job-list">
            {openings.map((job) => (
              <article className="career-job-card" key={job.title}>
                <div className="career-job-main">
                  <div className="career-job-icon">
                    <BriefcaseBusiness size={24} />
                  </div>

                  <div>
                    <h3>{job.title}</h3>

                    <div className="career-job-meta">
                      <span>
                        <Clock size={14} />
                        {job.type}
                      </span>

                      <span>
                        <MapPin size={14} />
                        {job.location}
                      </span>

                      <span>{job.experience}</span>
                    </div>
                  </div>
                </div>

                <div className="career-job-skills">
                  {job.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <a
                  href={`mailto:hello@sparkletechnologies.com?subject=${encodeURIComponent(
                    `Application for ${job.title}`
                  )}`}
                  className="career-apply-link"
                >
                  Apply Now <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="careers-cta">
        <div className="container">
          <h2>Don't See the Right Role?</h2>
          <p>
            You can reach out to us and share your skills and interests.
          </p>

          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </section>
    </main>
  );
}
