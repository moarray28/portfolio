 
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EMPTY_BUBBLES = 48;

function createBubbleLayout(skills) {
  const items = [
    ...skills.map((skill) => ({ skill, isEmpty: false })),
    ...Array.from({ length: EMPTY_BUBBLES }, () => ({
      skill: null,
      isEmpty: true,
    })),
  ];

  return items.map((item, index) => {
    // Deterministic pseudo-random values for stable positions.
    const random = (seed) => {
      const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    const size = item.isEmpty
      ? 18 + random(index + 10) * 25
      : 42 + random(index + 50) * 14;

    return {
      ...item,
      id: index,
      left: 5 + random(index + 100) * 90,
      top: 5 + random(index + 200) * 90,
      size,
      driftX: 8 + random(index + 300) * 22,
      driftY: 5 + random(index + 400) * 12,
      duration: 5 + random(index + 500) * 7,
      delay: -(random(index + 600) * 10),
    };
  });
}

function TechBubble({ bubble, reduceMotion }) {
  const {
    skill,
    isEmpty,
    left,
    top,
    size,
    driftX,
    driftY,
    duration,
    delay,
  } = bubble;

  return (
    <motion.div
      className={`tech-bubble ${
        isEmpty ? "tech-bubble-empty" : "tech-bubble-icon"
      }`}
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: size,
        height: size,
      }}
      initial={false}
      animate={
        reduceMotion
          ? { x: 5, y: 5 }
          : {
              x: [0, driftX, 0, -driftX, 0],
              y: [0, -driftY, 0, driftY, 0],
            }
      }
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }
      }
      whileHover={{
        scale: isEmpty ? 1.05 : 3,
        zIndex: 5,
      }}
      title={skill?.imgtitle}
      aria-label={skill?.imgtitle}
    >
      {skill && (
        <img
          src={skill.img}
          alt={skill.imgtitle}
          draggable="false"
          loading="lazy"
        />
      )}
    </motion.div>
  );
}

export default function TechBubbleField({ skills = [] }) {
  const reduceMotion = useReducedMotion();

  const bubbles = useMemo(
    () => createBubbleLayout(skills),
    [skills]
  );

  return (
    <div className="tech-bubble-field">
      {bubbles.map((bubble) => (
        <TechBubble
          key={bubble.skill?.imgtitle ?? `empty-${bubble.id}`}
          bubble={bubble}
          reduceMotion={reduceMotion}
        />
      ))}
    </div>
  );
}
