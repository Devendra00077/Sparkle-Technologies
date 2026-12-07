
// import { useState } from 'react';
// // FILE: src/App.jsx

// import {
//   Menu, X, ArrowRight, ArrowUpRight, Code2, Smartphone,
//   Globe, Cloud, ShieldCheck, BrainCircuit, Database,
//   CheckCircle2, ChevronDown, Sparkles, Monitor, Layers,
//   Rocket, Users, Clock, Award, Mail, Phone, MapPin
// } from "lucide-react";

// import {
//   FaGithub,
//   FaLinkedin,
//   FaInstagram,
//   FaFacebook
// } from "react-icons/fa";

// const services = [
//   { icon: <Globe />, title: 'Web Development', desc: 'Modern, scalable and high-performance websites built for your business.' },
//   { icon: <Smartphone />, title: 'App Development', desc: 'Powerful mobile applications with seamless user experiences.' },
//   { icon: <Code2 />, title: 'Custom Software', desc: 'Tailored software solutions designed around your business needs.' },
//   { icon: <BrainCircuit />, title: 'AI & Automation', desc: 'Smart automation and AI-powered solutions to improve productivity.' },
//   { icon: <Cloud />, title: 'Cloud Solutions', desc: 'Secure cloud infrastructure and reliable deployment solutions.' },
//   { icon: <ShieldCheck />, title: 'UI/UX Design', desc: 'Beautiful, intuitive and user-friendly digital experiences.' }
// ];

// const technologies = [
//   'React.js', 'Node.js', 'JavaScript', 'MongoDB',
//   'Express.js', 'Python', 'AWS', 'Firebase',
//   'HTML5', 'CSS3', 'Git', 'Figma'
// ];

// const industries = [
//   'Healthcare', 'Education', 'Finance', 'E-Commerce',
//   'Real Estate', 'Manufacturing'
// ];

// const projects = [
//   { category: 'Web Development', title: 'Modern E-Commerce Platform', desc: 'A scalable online shopping experience with a seamless customer journey.', number: '01' },
//   { category: 'Custom Software', title: 'Business Management System', desc: 'A centralized platform to simplify operations and improve productivity.', number: '02' },
//   { category: 'App Development', title: 'Smart Mobile Application', desc: 'A user-focused mobile experience designed for everyday convenience.', number: '03' }
// ];

// const process = [
//   { number: '01', title: 'Discover', desc: 'We understand your goals, users and business requirements.' },
//   { number: '02', title: 'Plan & Design', desc: 'We create a clear strategy and intuitive design.' },
//   { number: '03', title: 'Develop', desc: 'Our team builds and tests your digital solution.' },
//   { number: '04', title: 'Launch & Support', desc: 'We launch your product and provide ongoing support.' }
// ];

// const faqs = [
//   { q: 'What services does Sparkle Technologies offer?', a: 'We provide web development, app development, custom software, UI/UX design, AI automation and cloud solutions.' },
//   { q: 'How does a project usually start?', a: 'We begin with a discovery discussion to understand your goals, requirements, timeline and budget.' },
//   { q: 'Can you build custom software for my business?', a: 'Yes. We develop custom digital solutions based on your business requirements.' },
//   { q: 'Do you provide support after launch?', a: 'Yes. We can provide maintenance, improvements and technical support after launch.' }
// ];

// function App() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [activeFaq, setActiveFaq] = useState(0);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <div>
//       {/* NAVBAR */}
//       <header className="navbar">
//         <div className="container nav-container">
//           <a href="#home" className="brand" onClick={closeMenu}>
//             <span className="brand-icon"><Sparkles size={27} /></span>
//             <span className="brand-name">
//               SPARKLE
//               <small>TECHNOLOGIES</small>
//             </span>
//           </a>

//           <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
//             {menuOpen ? <X /> : <Menu />}
//           </button>

//           <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
//             {['Home', 'About', 'Services', 'Projects', 'Technologies', 'Careers'].map((item) => (
//               <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
//             ))}
//             <a href="#contact" className="btn-primary nav-cta" onClick={closeMenu}>
//               Let's Talk <ArrowUpRight size={17} />
//             </a>
//           </nav>
//         </div>
//       </header>

//       <main>
//         {/* HERO */}
//         <section className="hero" id="home">
//           <div className="container hero-grid">
//             <div className="hero-content">
//               <span className="eyebrow"><Sparkles size={15} /> INNOVATE. CREATE. TRANSFORM.</span>
//               <h1>Turning Ideas Into <span>Digital Reality.</span></h1>
//               <p>We build powerful digital experiences that help businesses innovate, grow and stay ahead in a changing world.</p>
//               <div className="hero-actions">
//                 <a href="#contact" className="btn-primary">Start Your Project <ArrowUpRight size={18} /></a>
//                 <a href="#services" className="btn-outline">Explore Services <ArrowRight size={18} /></a>
//               </div>
//               <div className="hero-trust">
//                 <div className="trust-avatars"><span>D</span><span>S</span><span>T</span></div>
//                 <p><strong>Built around your vision</strong><br />Technology that moves business forward</p>
//               </div>
//             </div>

//             <div className="hero-visual">
//               <div className="visual-glow"></div>
//               <div className="visual-card main-visual-card">
//                 <div className="visual-top"><span>✦ SPARKLE TECHNOLOGIES</span><span className="live-dot">● LIVE</span></div>
//                 <div className="visual-center">
//                   <div className="orbit orbit-one"></div>
//                   <div className="orbit orbit-two"></div>
//                   <div className="visual-logo"><Sparkles size={66} /></div>
//                 </div>
//                 <div className="visual-bottom">
//                   <div><strong>Ideas</strong><small>Imagine</small></div>
//                   <ArrowRight />
//                   <div><strong>Solutions</strong><small>Innovate</small></div>
//                   <ArrowRight />
//                   <div><strong>Growth</strong><small>Transform</small></div>
//                 </div>
//               </div>
//               <div className="floating-card floating-one"><Code2 /><span><strong>Clean Code</strong><small>Built to scale</small></span></div>
//               <div className="floating-card floating-two"><Rocket /><span><strong>Future Ready</strong><small>Made for growth</small></span></div>
//             </div>
//           </div>
//         </section>

//         {/* CLIENTS */}
//         <section className="clients-section">
//           <div className="container">
//             <p className="clients-heading">TECHNOLOGY THAT POWERS AMBITION</p>
//             <div className="client-logos">
//               {['INNOVATE', 'NEXORA', 'TECHFLOW', 'DIGICORE', 'FUTURIX'].map(name => <span key={name}>{name}</span>)}
//             </div>
//           </div>
//         </section>

//         {/* ABOUT */}
//         <section className="section about-section" id="about">
//           <div className="container about-grid">
//             <div className="about-visual">
//               <div className="about-main-card">
//                 <Sparkles size={55} />
//                 <h3>Technology with Purpose.</h3>
//                 <p>Ideas become impact when creativity meets technology.</p>
//               </div>
//               <div className="about-stat"><strong>100%</strong><span>Commitment to quality</span></div>
//             </div>
//             <div className="about-content">
//               <span className="eyebrow">WHO WE ARE</span>
//               <h2 className="section-title">We turn complex challenges into <span>simple solutions.</span></h2>
//               <p className="section-description">At Sparkle Technologies, we believe technology should make businesses stronger, smarter and more connected. We combine creativity, engineering and strategic thinking to build digital products that create real value.</p>
//               <ul className="check-list">
//                 <li><CheckCircle2 /> Business-focused solutions</li>
//                 <li><CheckCircle2 /> Modern and scalable technology</li>
//                 <li><CheckCircle2 /> Quality-driven development</li>
//               </ul>
//               <a href="#contact" className="text-link">Discover Our Story <ArrowRight size={17} /></a>
//             </div>
//           </div>
//         </section>

//         {/* WHY US */}
//         <section className="section why-section">
//           <div className="container">
//             <div className="section-heading center">
//               <span className="eyebrow">WHY SPARKLE</span>
//               <h2 className="section-title">Your vision deserves <span>the right technology.</span></h2>
//               <p className="section-description">A thoughtful approach, a collaborative team and a commitment to meaningful results.</p>
//             </div>
//             <div className="why-grid">
//               {[
//                 [<Award />, 'Quality First', 'We focus on reliable solutions and attention to every detail.'],
//                 [<Users />, 'Collaborative Team', 'We work closely with you at every stage of the journey.'],
//                 [<Rocket />, 'Future Ready', 'We build flexible products designed to evolve with your business.'],
//                 [<Clock />, 'Reliable Delivery', 'We value clear communication, planning and timely execution.']
//               ].map(([icon, title, desc]) => (
//                 <div className="why-card" key={title}><div className="icon-box">{icon}</div><h3>{title}</h3><p>{desc}</p></div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* SERVICES */}
//         <section className="section services-section" id="services">
//           <div className="container">
//             <div className="section-heading">
//               <span className="eyebrow">WHAT WE DO</span>
//               <h2 className="section-title">Digital solutions for <span>real-world impact.</span></h2>
//               <p className="section-description">From the first idea to the final product, we help you build what comes next.</p>
//             </div>
//             <div className="services-grid">
//               {services.map((service, i) => (
//                 <article className="service-card" key={service.title}>
//                   <div className="icon-box">{service.icon}</div>
//                   <span className="card-number">0{i + 1}</span>
//                   <h3>{service.title}</h3>
//                   <p>{service.desc}</p>
//                   <a href="#contact" className="card-link">Explore Service <ArrowUpRight size={17} /></a>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* TECHNOLOGIES */}
//         <section className="section tech-section" id="technologies">
//           <div className="container">
//             <div className="section-heading center">
//               <span className="eyebrow">OUR TECHNOLOGY STACK</span>
//               <h2 className="section-title">Built with the <span>right tools.</span></h2>
//               <p className="section-description">We choose proven technologies to build secure, scalable and modern digital products.</p>
//             </div>
//             <div className="tech-grid">
//               {technologies.map((tech, i) => <div className="tech-item" key={tech}><span className="tech-symbol">{['R', 'N', 'JS', 'M', 'E', 'Py', 'AWS', 'F', '5', '3', 'G', 'Fi'][i]}</span><strong>{tech}</strong></div>)}
//             </div>
//           </div>
//         </section>

//         {/* INDUSTRIES */}
//         <section className="section industries-section" id="industries">
//           <div className="container industries-grid">
//             <div>
//               <span className="eyebrow">INDUSTRIES WE SERVE</span>
//               <h2 className="section-title">Technology that works across <span>industries.</span></h2>
//               <p className="section-description">Every industry has unique challenges. We create digital solutions that address the needs of your business and customers.</p>
//               <a href="#contact" className="btn-primary">Discuss Your Idea <ArrowUpRight size={18} /></a>
//             </div>
//             <div className="industry-list">
//               {industries.map((industry, i) => <div className="industry-item" key={industry}><span>0{i + 1}</span><strong>{industry}</strong><ArrowUpRight /></div>)}
//             </div>
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section className="section projects-section" id="projects">
//           <div className="container">
//             <div className="section-heading">
//               <span className="eyebrow">FEATURED WORK</span>
//               <h2 className="section-title">Ideas transformed into <span>experiences.</span></h2>
//               <p className="section-description">A look at the kinds of digital experiences we love creating.</p>
//             </div>
//             <div className="projects-grid">
//               {projects.map(project => (
//                 <article className="project-card" key={project.number}>
//                   <div className={`project-art project-art-${project.number}`}>
//                     <span className="project-count">{project.number}</span>
//                     <div className="project-art-icon"><Layers size={65} /></div>
//                     <span className="project-art-label">SPARKLE / DIGITAL</span>
//                   </div>
//                   <div className="project-info"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.desc}</p><a href="#contact" className="text-link">Discuss a Similar Project <ArrowUpRight size={17} /></a></div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* PROCESS */}
//         <section className="section process-section">
//           <div className="container">
//             <div className="section-heading center">
//               <span className="eyebrow">HOW WE WORK</span>
//               <h2 className="section-title">A clear path from idea <span>to impact.</span></h2>
//             </div>
//             <div className="process-grid">
//               {process.map(step => <div className="process-card" key={step.number}><span className="process-number">{step.number}</span><h3>{step.title}</h3><p>{step.desc}</p></div>)}
//             </div>
//           </div>
//         </section>

//         {/* TESTIMONIALS */}
//         <section className="section testimonial-section">
//           <div className="container testimonial-content">
//             <span className="eyebrow">WORKING TOGETHER</span>
//             <h2>Great digital products start with <span>great collaboration.</span></h2>
//             <p>We believe the best outcomes come from listening, sharing ideas and working together towards a common goal.</p>
//             <a href="#contact" className="btn-primary">Let's Build Together <ArrowUpRight size={18} /></a>
//           </div>
//         </section>

//         {/* FAQ */}
//         <section className="section faq-section" id="faq">
//           <div className="container faq-grid">
//             <div><span className="eyebrow">GOT QUESTIONS?</span><h2 className="section-title">Frequently asked <span>questions.</span></h2><p className="section-description">Here are answers to some common questions. Have another question? Get in touch with us.</p><a href="#contact" className="text-link">Contact Our Team <ArrowRight size={17} /></a></div>
//             <div className="faq-list">
//               {faqs.map((faq, i) => <div className={`faq-item ${activeFaq === i ? 'faq-active' : ''}`} key={faq.q}>
//                 <button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}><span>{faq.q}</span><ChevronDown size={20} /></button>
//                 {activeFaq === i && <p>{faq.a}</p>}
//               </div>)}
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="cta-section" id="contact">
//           <div className="container cta-inner">
//             <div><span className="eyebrow">HAVE AN IDEA?</span><h2>Let's create something <span>extraordinary.</span></h2><p>Tell us about your next project. Let's turn your vision into reality.</p></div>
//             <a href="mailto:hello@sparkletechnologies.com" className="btn-light">Start a Conversation <ArrowUpRight size={18} /></a>
//           </div>
//         </section>
//       </main>

//       {/* FOOTER */}
//       <footer className="footer" id="careers">
//         <div className="container">
//           <div className="footer-grid">
//             <div className="footer-about">
//               <a href="#home" className="brand footer-brand"><span className="brand-icon"><Sparkles size={27} /></span><span className="brand-name">SPARKLE<small>TECHNOLOGIES</small></span></a>
//               <p>Turning Ideas Into Digital Reality. We create technology solutions that help businesses move forward.</p>
//        // FILE: Social Links JSX

// <div className="social-links">
//   <a href="#contact" aria-label="LinkedIn">
//     <FaLinkedin />
//   </a>

//   <a href="#contact" aria-label="Instagram">
//     <FaInstagram />
//   </a>

//   <a href="#contact" aria-label="Facebook">
//     <FaFacebook />
//   </a>

//   <a href="#contact" aria-label="GitHub">
//     <FaGithub />
//   </a>
// </div>
//             </div>
//             <div><h4>Quick Links</h4><a href="#about">About Us</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#technologies">Technologies</a></div>
//             <div><h4>Our Services</h4><a href="#services">Web Development</a><a href="#services">App Development</a><a href="#services">UI/UX Design</a><a href="#services">Cloud Solutions</a></div>
//             <div><h4>Get In Touch</h4><a href="mailto:hello@sparkletechnologies.com"><Mail /> hello@sparkletechnologies.com</a><a href="tel:+910000000000"><Phone /> +91 00000 00000</a><span><MapPin /> India</span></div>
//           </div>
//           <div className="footer-bottom"><p>© {new Date().getFullYear()} Sparkle Technologies. All rights reserved.</p><p>Designed with purpose. Built for growth.</p></div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default App;



// FILE: src/App.jsx

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Technologies from "./pages/Technologies";
import Industries from "./pages/Industries";
import Careers from "./pages/Careers";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

