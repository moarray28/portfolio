import { useState } from "react";
import profile from "../assets/profile.png";
import reactjs from "../assets/react.svg";
import nodejs from "../assets/nodejs.svg";
import html from "../assets/html.svg";
import css from "../assets/css.svg";
import javascript from "../assets/javascript.svg";
import java from "../assets/java.svg";
import bootstrap from "../assets/bootstrap.svg";
import tailwind from "../assets/tailwind.svg";
import express from "../assets/express.svg";
import mongodb from "../assets/mongodb.svg";
import redux from "../assets/redux.svg";
import json from "../assets/json.svg";
import mealmate from "../assets/mealmate.png";
import notesapp from "../assets/notesapp.png";
import Skills from "./Skills";
import toolnode from "../assets/toolnode.png";
import snlgame from "../assets/snlgame.png";
import { Link } from "react-scroll";
import contactlight from "../assets/contactlight.gif";
import gameapp from "../assets/gameapp.png";
import newswave from "../assets/newswave.png";
import { motion, AnimatePresence } from "framer-motion";
import TechBubbleField from "./TechBubbleField";
import ChessCorner from "./ChessCorner";
import AboutSplitLens from "./AboutSplitLens";
const skills = [
  { img: reactjs, imgtitle: "React JS" },
  { img: html, imgtitle: "HTML" },
  { img: css, imgtitle: "CSS" },
  { img: javascript, imgtitle: "Javascript" },
  { img: nodejs, imgtitle: "Node JS" },
  { img: java, imgtitle: "Java" },
  { img: tailwind, imgtitle: "Tailwind CSS" },
  { img: bootstrap, imgtitle: "Bootstrap" },
  { img: mongodb, imgtitle: "MongoDB" },
  { img: express, imgtitle: "Express" },
  { img: json, imgtitle: "JSON" },
  { img: redux, imgtitle: "Redux" },
];

const projects = [
  {
    id: 6,
    image: mealmate,
    title: "E-Canteen Application",
    description:
      "Smart, queue-free food ordering with live menus, pre-ordering, and digital payments.",
    liveLink: "https://ecanteen-system.vercel.app/",
    codeLink: "https://github.com/Prajapati-Shivam/ecanteen-system",
  },
  {
    id: 3,
    image: toolnode,
    title: "Tool Renting Platform",
    description:
      "Renting platform where user can be both borrower or lender ",
    liveLink: "https://tool-node.vercel.app/",
    codeLink: "https://github.com/moarray28/ToolNode",
  },
  {
    id: 2,
    image: newswave,
    title: "Newswave - News Center",
    description:
      "A news website with unique features like news search and high-end user engagement.",
    liveLink: "https://newswave-eight.vercel.app/",
    codeLink: "https://github.com/moarray28/newswave",
  },
  {
    id: 1,
    image: notesapp,
    title: "Notes App",
    description:
      "A MERN stack notes app where one can save, check, and uncheck daily goals.",
    liveLink: "https://todoclient-g4au.onrender.com",
    codeLink: "https://github.com/moarray28/todolist",
  },
  {
    id: 4,
    image: snlgame,
    title: "Snakes & Ladder Game",
    description:
      "A traditional board game as a desktop application. It is created using Core Java.",
    liveLink: null, // No live link for this project
    codeLink: "https://github.com/moarray28/snlgame",
  },
  {
    id: 5,
    image: gameapp,
    title: "Game Listing App",
    description:
      "A Listing app where one can see daily updates on games and have information about it.",
    liveLink: "https://epicplay-moarray28s-projects.vercel.app/",
    codeLink: "https://github.com/moarray28/gamelisting",
  },
  
];

const journey = [
  {
    id: "education",
    period: "Academic foundation",
    type: "Education",
    title: "Master of Computer Applications",
    organization: "Mumbai Educational Trust's Institute of Computer Science",
    description:
      "Built a foundation in computer applications and software development, and grew an interest in solving practical problems with technology.",
    tags: ["Software development", "AI/ML"],
  },
  {
    id: "revvity",
    period: "Jan 2026 — Sep 2026",
    type: "Industry experience",
    title: "Software Engineer Intern",
    organization: "Revvity",
    description:
      "Contributed to AI integrations across Salesforce, Jira, and Confluence, and worked on AI agents for software workflows.",
    tags: ["AI integration","AI Agents","Salesforce", "Jira", "Confluence"],
  },
  {
    id: "direction",
    period: "The direction I’m building toward",
    type: "Next chapter",
    title: "AI-powered software that solves real problems",
    organization: "Software × AI",
    description:
      "Bringing product-minded software engineering and practical AI together to create applications that are genuinely useful.",
    tags: ["Applied AI", "Full-stack products", "Problem solving"],
  },
];

export default function Content() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resumeStatus, setResumeStatus] = useState("");
  const [statusType, setStatusType] = useState("success");
  const [status, setStatus] = useState("");
  const [activeJourney, setActiveJourney] = useState("revvity");

  const backendurl = import.meta.env.VITE_BACKEND_URL;
  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      if (!backendurl) {
        throw new Error("Contact service is not configured.");
      }

      const response = await fetch(`${backendurl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error("The contact request could not be sent.");
      }

      setStatus("Thanks for reaching out. Your message is on its way.");
      setStatusType("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error sending contact message:", error);
      setStatus("Your message could not be sent. Please try again.");
      setStatusType("error");
    } finally {
      setLoading(false);
    }
  };

  const downloadResume = () => {
    setResumeStatus("");
    try {
      if (!backendurl) {
        throw new Error("Resume service is not configured.");
      }

      window.location.assign(`${backendurl}/download/resume`);
    } catch (error) {
      console.error("Error opening the resume download:", error);
      setResumeStatus("Résumé download is unavailable right now.");
    }
  };

  const [transformStyle, setTransformStyle] = useState({
    transform: "perspective(1500px) rotateX(0deg) rotateY(0deg)",
  });

  // Handle mouse movement
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const {
      left,
      top,
      width,
      height,
    } = e.currentTarget.getBoundingClientRect();

    // Calculate the mouse position relative to the element
    const offsetX = (clientX - left) / width;
    const offsetY = (clientY - top) / height;

    // Calculate rotation angles
    const rotateX = (offsetY - 0.5) * 20; // 20 degrees rotation based on Y position
    const rotateY = (offsetX - 0.5) * -20; // -20 degrees rotation based on X position

    // Update the transform style
    setTransformStyle({
      transform: `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    });
  };

  return (
    <>
  
    <section id="hero" className="hero section-wrap">
      <div className="hero-layout">
        {/* Text Section */}
        <div className="hero-copy">

  <h1>
    Hey, I’m Ritesh More.
    <br />
    <span>I build software</span>
    <br />
    that puts AI to work.
  </h1>

  
  <div className="hero-actions">
    <Link
      to="contact"
      smooth={true}
      duration={600}
      offset={-76}
      className="button button-primary"
    >
      Let’s talk <span aria-hidden="true">↗</span>
    </Link>

    <button
      onClick={downloadResume}
      type="button"
      className="button button-secondary"
    >
      Get My Resume <span aria-hidden="true">↓</span>
    </button>
  </div>
  {resumeStatus && <p className="resume-status" role="status">{resumeStatus}</p>}
  
</div>


        {/* Profile Image (unchanged animation logic) */}
        <div className="hero-visual" onMouseMove={handleMouseMove}>
          <div className="visual-grid" />
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <img
            src={profile}
            alt="Ritesh More"
            className="profile-image"
            style={transformStyle}
          />
          <div className="visual-chip chip-top"><span className="chip-mark">AI</span> Applied intelligence</div>
          <div className="visual-chip chip-bottom"><span className="chip-mark">{"</>"}</span> Full-stack thinking</div>
          <div className="visual-index">MUMBAI, INDIA <span>·</span> BUILDING WITH PURPOSE</div>
        </div>
      </div>
      </section>

      <section id="about" className="about-section section-wrap section-space">
        <div>
          {/* Section Title */}
        
          <h2 className="section-title">
            A bit about me
          </h2>

          {/* Interactive Human + AI Split Lens */}
          <AboutSplitLens />
        </div>
      </section>

      <section id="journey" className="journey-section section-wrap section-space">
        <div className="section-heading section-heading-row">
          <div>
          
            <h2 className="section-title">A few important<br />checkpoints.</h2>
          </div>
          
        </div>
        <div className="journey-list">
          {journey.map((item, index) => {
            const isOpen = activeJourney === item.id;
            return (
              <article
                className={`journey-item ${isOpen ? "journey-item-active" : ""}`}
                key={item.id}
                onClick={() => setActiveJourney(isOpen ? null : item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveJourney(isOpen ? null : item.id);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <div className="journey-rail" aria-hidden="true">
                  <span className={`journey-marker${isOpen ? " journey-marker-featured" : ""}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {index < journey.length - 1 && <span className="journey-connector" />}
                </div>
                <div className="journey-card">
                  <div className="journey-meta" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span>{item.type}</span>
                      <time> · {item.period}</time>
                    </div>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", color: "var(--muted)" }}>
                      {isOpen ? "Expanded" : "Click to expand →"}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="journey-organization">{item.organization}</p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="journey-description" style={{ marginTop: "0.65rem" }}>
                          {item.description}
                        </p>
                        <div className="journey-tags">
                          {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section section-space">
  <div className="section-wrap">
      <div className="section-heading section-heading-row">
        <div>
        
          <h2 className="section-title">Built across the stack.</h2>
        </div>
         </div>

    <div className="skills-panel">
      <Skills skills={skills} />
    </div>
    <div className="learning-strip"><span className="learning-icon" aria-hidden="true">✳</span><p><strong>Currently exploring</strong> AI engineering, intelligent applications, and the software that brings them to people.</p></div>
  </div>
</section>



      <section id="projects" className="projects-section section-wrap section-space">
        <div className="section-heading section-heading-row">
          <div>
            
            <h2 className="section-title">Ideas made tangible.</h2>
          </div>
          <a className="text-link" href="https://github.com/moarray28" target="_blank" rel="noopener noreferrer">More on GitHub <span aria-hidden="true">↗</span></a>
        </div>
 <div className="projects-grid">
                {projects.map((project) => (
                    <article key={project.id} className="project-card">
                      <a
                        className="project-image"
                        href={project.liveLink || project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title}`}
                      >
                        <img
                          className="project-preview"
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                        />
                        <span className="project-arrow" aria-hidden="true">↗</span>
                      </a>
                      <div className="project-content">
                        <h3>
                          {project.title}
                        </h3>
                        <p className="project-description">
                          {project.description}
                        </p>
                        
                        <a
                          href={project.codeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          See Code <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                ))}
        </div>
      </section>

<section id="contact" className="section-wrap section-space scroll-mt-16">
  <div className="section-heading section-heading-row">
    <div>
      <p className="eyebrow">Get in touch</p>
      <h2 className="section-title">Let's Connect</h2>
    </div>
  </div>

  <div
    style={{
      background: "transparent",
      border: "none",
      boxShadow: "none",
      padding: "0",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "2rem",
      alignItems: "center",
    }}
  >
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
      <div
        style={{
          width: "220px",
          height: "220px",
          borderRadius: "9999px",
          border: "2px solid var(--line)",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={contactlight}
          alt="Illustration of a person at a desk receiving a message"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          loading="lazy"
        />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
        <a
          href="mailto:moreritesh028@gmail.com"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.82rem",
            color: "var(--accent-one)",
          }}
        >
          moreritesh028@gmail.com
        </a>
        <span style={{ color: "var(--muted)", fontSize: "0.82rem" }}>· Mumbai, India</span>
      </div>
    </div>

    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}
    >
      <input
        id="name"
        name="name"
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setStatus("");
        }}
        placeholder="Your Name"
        required
        className="form-input"
      />

      <input
        id="email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setStatus("");
        }}
        placeholder="Your Email"
        required
        className="form-input"
      />

      <textarea
        id="message"
        name="message"
        rows="4"
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          setStatus("");
        }}
        placeholder="Your Message"
        required
        className="form-input form-textarea"
      />

      <button
        type="submit"
        disabled={loading}
        className="button button-primary send-button"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {!!status && (
        <div
          className={`form-status ${statusType === "success" ? "success" : "error"}`}
          role="status"
        >
          {status}
        </div>
      )}
    </form>
  </div>
</section>

      <ChessCorner />
       </>
  );
}
