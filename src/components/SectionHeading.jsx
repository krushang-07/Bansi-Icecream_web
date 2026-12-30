import { motion, MotionConfig } from "framer-motion";
import "./SectionHeading.css";

// Sprinkle trails on each side: a bar ending in a dot
function Trail({ side }) {
  const from = side === "left" ? -120 : 120;
  return (
    <span className={`sh-trail sh-${side}`} aria-hidden="true">
      {[55, 100, 75].map((width, i) => (
        <motion.i
          key={i}
          style={{ width: `${width}%` }}
          initial={{ opacity: 0, x: from }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 11,
            delay: i * 0.12,
          }}
        />
      ))}
    </span>
  );
}

export default function SectionHeading({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="sh">
        <Trail side="left" />
        <div className="sh-middle">
          {children}
          <svg className="sh-wave" viewBox="0 0 200 34" aria-hidden="true">
            <motion.path
              d="M6 20q17-18 34 0t34 0t34 0t34 0t34 0"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4 }}
            />
            <circle cx="188" cy="12" r="8" />
          </svg>
        </div>
        <Trail side="right" />
      </div>
    </MotionConfig>
  );
}
