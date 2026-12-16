import { useState } from "react";
import PropTypes from "prop-types";

const CATEGORIES = ["All", "Frontend", "Backend & DB", "AI & Tools"];

const SKILL_META = {
  "React JS": { category: "Frontend", note: "Built conversational AI Quote Assistant UI & interactive SPAs." },
  "HTML": { category: "Frontend", note: "Semantic, accessible markup across full-stack web apps." },
  "CSS": { category: "Frontend", note: "Responsive layouts, custom themes, and smooth micro-interactions." },
  "Javascript": { category: "Frontend", note: "Core language for frontend logic, async workflows, and Node APIs." },
  "Tailwind CSS": { category: "Frontend", note: "Rapid, consistent UI styling with utility-first design." },
  "Bootstrap": { category: "Frontend", note: "Clean component grids and responsive prototypes." },
  "Redux": { category: "Frontend", note: "Predictable state management for complex React apps." },
  "Node JS": { category: "Backend & DB", note: "REST APIs, real-time Socket.io servers, and backend services." },
  "Express": { category: "Backend & DB", note: "Structured routing, auth middleware, and API orchestration." },
  "MongoDB": { category: "Backend & DB", note: "NoSQL schemas for peer-to-peer platforms and user data." },
  "Java": { category: "Backend & DB", note: "Strong OOP foundation, DSA, and desktop/backend apps." },
  "JSON": { category: "Backend & DB", note: "Structured LLM output validation & API data contracts." },
};

const EXTRA_SKILLS = [
  { imgtitle: "Python & FastAPI", category: "AI & Tools", badge: "PY", note: "LLM service orchestration, JSON validation & policy citation checks." },
  { imgtitle: "PostgreSQL", category: "Backend & DB", badge: "PG", note: "Audit logging, approval workflows & analytics in Supabase." },
  { imgtitle: "Claude Code & MCP", category: "AI & Tools", badge: "AI", note: "Agentic dev tools integrated with Jira, Confluence & Salesforce." },
  { imgtitle: "Salesforce & Databricks", category: "AI & Tools", badge: "SF", note: "Enterprise CRM transactional data & analytics integrations at Revvity." },
];

export default function Skills({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);

  const allSkills = [
    ...skills.map((s) => ({
      ...s,
      ...(SKILL_META[s.imgtitle] || { category: "Frontend", note: "Used in production and personal full-stack projects." }),
    })),
    ...EXTRA_SKILLS,
  ];

  const filtered =
    activeCategory === "All"
      ? allSkills
      : allSkills.filter((s) => s.category === activeCategory);

  const activeDetail =
    allSkills.find((s) => s.imgtitle === selectedSkill) || filtered[0];

  return (
    <div className="skills-interactive">
      <div className="skills-tabs" role="tablist" aria-label="Skill categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => {
              setActiveCategory(cat);
              setSelectedSkill(null);
            }}
            className={`skills-tab ${activeCategory === cat ? "skills-tab-active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="skills-grid-new">
        {filtered.map((skill) => {
          const isSelected = activeDetail?.imgtitle === skill.imgtitle;
          return (
            <button
              key={skill.imgtitle}
              type="button"
              onClick={() => setSelectedSkill(skill.imgtitle)}
              className={`skill-pill ${isSelected ? "skill-pill-active" : ""}`}
            >
              <span className="skill-pill-icon">
                {skill.img ? (
                  <img src={skill.img} alt="" loading="lazy" />
                ) : (
                  <span className="skill-badge">{skill.badge}</span>
                )}
              </span>
              <span className="skill-pill-name">{skill.imgtitle}</span>
            </button>
          );
        })}
      </div>

    
    </div>
  );
}

Skills.propTypes = {
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      img: PropTypes.string,
      imgtitle: PropTypes.string.isRequired,
    })
  ),
};
