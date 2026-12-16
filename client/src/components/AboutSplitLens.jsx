import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LENS_MODES = [
  {
    id: "craft",
    label: "Craft",
    tag: "Full-Stack Engineering",
    headline: "Reliable, approachable software built from the ground up.",
    body: "I focus on clean, responsive interfaces and solid backend systems using React, Node.js, Express, MongoDB, and PostgreSQL. From peer-to-peer platforms with real-time Socket.io messaging to audit-logged support tools, I care about software that feels effortless to use.",
    highlights: ["React & Tailwind", "Node.js & Express", "PostgreSQL & MongoDB", "Socket.io"],
  },
  {
    id: "both",
    label: "Craft × AI",
    tag: "Where Software Meets Intelligence",
    headline: "Putting practical AI inside real product workflows.",
    body: "I’m Ritesh Ravindra More from Mumbai, India (MCA, 9.04 CGPA). My sweet spot is bridging full-stack engineering with applied AI—like building the React frontend for Revvity’s AI Quote Assistant backed by Salesforce CRM and Databricks, or shipping a Next.js + FastAPI support tool.",
    highlights: ["AI Quote Assistant", "Salesforce & Databricks", "Next.js + FastAPI", "9.04 CGPA · MCA"],
  },
  {
    id: "intelligence",
    label: "Intelligence",
    tag: "Applied AI & Agents",
    headline: "Agentic workflows and reusable AI frameworks that save real time.",
    body: "At Revvity, I architected a reusable AI Use-Case Framework on Microsoft Foundry and built Claude Code + MCP developer tools—a Ticket Analyzer and Solution Builder integrated with Jira, Confluence, and Salesforce—saving 5–10 minutes per ticket.",
    highlights: ["Claude Code & MCP", "Microsoft Foundry", "Jira & Confluence", "LLM Orchestration"],
  },
];

export default function AboutSplitLens() {
  const [index, setIndex] = useState(1); // Default to "Craft × AI"
  const active = LENS_MODES[index];

  return (
    <div className="about-grid">
      {/* Left Panel: Revealed Story */}
      <div className="about-story">
        <div className="window-bar">
          <span></span><span></span><span></span>
          <span className="window-label">{active.tag}</span>
        </div>
        <div className="about-story-copy">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "var(--ink)",
                  margin: "0 0 0.75rem",
                  lineHeight: 1.35,
                }}
              >
                {active.headline}
              </h3>
              <p style={{ margin: 0, lineHeight: 1.7, color: "var(--muted)" }}>
                {active.body}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.45rem",
                  marginTop: "1.25rem",
                }}
              >
                {active.highlights.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.75rem",
                      padding: "0.28rem 0.65rem",
                      borderRadius: "999px",
                      background: "var(--surface-soft)",
                      color: "var(--ink)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right Panel: Human + AI Split Lens Control */}
      <div
        style={{
          borderRadius: "1.25rem",
          border: "1px solid var(--line)",
          background: "var(--surface)",
          padding: "1.75rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <div>
          <p className="eyebrow" style={{ marginBottom: "0.4rem" }}>
            Interactive Lens
          </p>
          <h3
            style={{
              fontSize: "1.25rem",
              fontWeight: 700,
              margin: "0 0 0.5rem",
              color: "var(--ink)",
            }}
          >
            Slide between Craft &amp; Intelligence
          </h3>
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--muted)", lineHeight: 1.55 }}>
            Move the lens to explore how my full-stack engineering and applied AI work come together.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Dynamic Craft vs Intelligence balance bar */}
          <div
            style={{
              height: "6px",
              borderRadius: "999px",
              background: "var(--surface-soft)",
              overflow: "hidden",
              display: "flex",
            }}
            aria-hidden="true"
          >
            <motion.div
              animate={{ width: index === 0 ? "100%" : index === 1 ? "50%" : "0%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{ background: "var(--accent-one)", height: "100%" }}
            />
            <motion.div
              animate={{ width: index === 0 ? "0%" : index === 1 ? "50%" : "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              style={{ background: "var(--accent-two)", height: "100%" }}
            />
          </div>

          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-label="Slide between Craft, Craft times AI, and Intelligence"
            style={{
              width: "100%",
              accentColor: "var(--accent-one)",
              cursor: "pointer",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "0.5rem",
            }}
          >
            {LENS_MODES.map((mode, i) => {
              const isSelected = i === index;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`skills-tab ${isSelected ? "skills-tab-active" : ""}`}
                  style={{ textAlign: "center", padding: "0.5rem 0.4rem" }}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
