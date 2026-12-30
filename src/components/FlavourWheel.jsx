import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import "./FlavourWheel.css";
import SectionHeading from "./SectionHeading";

const stick = (
  <rect x="90" y="220" width="20" height="75" rx="9" fill="#e8c48a" />
);
const scoop = (cx, cy, r, fill) => <circle cx={cx} cy={cy} r={r} fill={fill} />;

// Each art is a simple drawing. To use a photo, add image: "/your-file.png" (transparent PNG).
const items = [
  {
    name: "Stick Bars",
    art: (
      <>
        {stick}
        <path
          d="M45 90a55 70 0 0 1 110 0v135q0 15-15 15H60q-15 0-15-15Z"
          fill="#4a2418"
        />
        <path
          d="M75 75v140M105 60v155"
          stroke="#6b3a28"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    name: "Cones",
    art: (
      <>
        <path d="M52 140h96L100 295Z" fill="#d89b52" />
        {scoop(100, 120, 55, "#fbf1dc")}
        {scoop(100, 70, 42, "#c8102e")}
      </>
    ),
  },
  {
    name: "Cups",
    art: (
      <>
        {scoop(68, 140, 45, "#fbf1dc")}
        {scoop(132, 140, 45, "#6b3a28")}
        {scoop(100, 100, 48, "#c8102e")}
        <path d="M30 150h140l-20 110H50Z" fill="#171212" />
        <path d="M38 190h124l-6 30H44Z" fill="#fbf1dc" />
      </>
    ),
  },
  {
    name: "Sundaes",
    art: (
      <>
        {scoop(100, 115, 55, "#fbf1dc")}
        <path
          d="M55 90q45-50 90 0l-12 35-15-20-18 30-17-28-17 18Z"
          fill="#4a2418"
        />
        {scoop(100, 45, 17, "#c8102e")}
        <path
          d="M35 140h130q-8 75-55 80v45h35v15H55v-15h35v-45q-47-5-55-80Z"
          fill="#c8102e"
        />
      </>
    ),
  },
  {
    name: "Chocolate Treats",
    art: (
      <>
        {stick}
        <rect x="45" y="30" width="110" height="200" rx="28" fill="#2b150e" />
        <path
          d="M45 90l110-35M45 145l110-35M45 200l110-35"
          stroke="#c9925a"
          strokeWidth="9"
        />
      </>
    ),
  },
  {
    name: "Frozen Delights",
    art: (
      <>
        {stick}
        <path
          d="M45 90a55 70 0 0 1 110 0v135q0 15-15 15H60q-15 0-15-15Z"
          fill="#c8102e"
        />
        <path d="M45 140h110v45H45Z" fill="#fbf1dc" />
      </>
    ),
  },
];

const angle = (i) => -75 + i * (150 / (items.length - 1));
const point = (a, r) => ({
  left: `${50 + r * Math.sin((a * Math.PI) / 180)}%`,
  top: `${50 - r * Math.cos((a * Math.PI) / 180)}%`,
});
const spring = { type: "spring", stiffness: 90, damping: 14 };

export default function FlavourWheel() {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <MotionConfig reducedMotion="user">
      <section className="fw">
        <SectionHeading>
          <div className="fw-title" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.h2
                key={item.name}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -60, opacity: 0 }}
              >
                {item.name}
              </motion.h2>
            </AnimatePresence>
          </div>
        </SectionHeading>

        <div className="fw-stage">
          <div className="fw-wheel">
            <div className="fw-ring" />
            <div className="fw-ring fw-inner" />

            <motion.div
              className="fw-arm"
              initial={false}
              animate={{ rotate: angle(active) }}
              transition={spring}
            >
              <i />
            </motion.div>

            <div className="fw-centre">
              <div className="fw-blob" />
              <div className="fw-blob fw-two" />
              <div className="fw-blob fw-three" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.name}
                  className="fw-art"
                  initial={{ y: 120, rotate: 35, scale: 0.4, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
                  exit={{
                    y: -80,
                    rotate: -35,
                    scale: 0.4,
                    opacity: 0,
                    transition: { duration: 0.2 },
                  }}
                  transition={spring}
                >
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <svg
                      viewBox="0 0 200 300"
                      role="img"
                      aria-label={item.name}
                    >
                      {item.art}
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="fw-items">
              {items.map((it, i) => (
                <button
                  key={it.name}
                  type="button"
                  style={{ ...point(angle(i), 46), "--a": `${angle(i)}deg` }}
                  className={i === active ? "active" : ""}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  {it.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Link to="/products" className="fw-link">
          View our products
        </Link>
      </section>
    </MotionConfig>
  );
}
