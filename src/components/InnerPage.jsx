import { motion, MotionConfig } from "framer-motion";
import "./InnerPage.css";

const pop = { type: "spring", stiffness: 100, damping: 13 };

// Wrap any block to make it spring in on scroll
export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 60, rotate: -3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ ...pop, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function InnerPage({
  eyebrow,
  title,
  description,
  image,
  children,
}) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="pg">
        <section className="pg-hero">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={pop}
          >
            <p className="pg-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </motion.div>
          <motion.div
            className="pg-hero-img"
            initial={{ scale: 0, rotate: 30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={pop}
          >
            <img src={image} alt="" />
          </motion.div>
        </section>

        <div className="pg-marquee" aria-hidden="true">
          <div>
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i}>Good flavours. Great memories. ♥</span>
            ))}
          </div>
        </div>

        {children}
      </main>
    </MotionConfig>
  );
}
