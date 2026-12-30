import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import logo from "../assets/images/logo.png";
import "./Loader.css";

const ease = [0.76, 0, 0.24, 1];
const fade = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease },
});

export default function Loader({ onDone }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let loadTimer;
    const started = Date.now();
    const finish = () => {
      clearTimeout(loadTimer);
      // stay at least 2.6s so the animation can play
      loadTimer = setTimeout(
        () => {
          setShow(false);
          onDone?.();
        },
        Math.max(0, 2600 - (Date.now() - started)),
      );
    };
    const safety = setTimeout(finish, 6000);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(safety);
      window.removeEventListener("load", finish);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence
        onExitComplete={() => (document.body.style.overflow = "")}
      >
        {show && (
          <motion.div
            className="ld"
            role="status"
            aria-label="Loading Bansi Ice Cream"
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease }}
          >
            <div className="ld-mark">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <motion.circle
                  cx="50"
                  cy="50"
                  r="49"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: -90 }}
                  transition={{ duration: 2.2, ease }}
                />
              </svg>
              <motion.img src={logo} alt="" {...fade(0.3)} />
            </div>
            <motion.h2 {...fade(0.7)}>Bansi Ice Cream</motion.h2>
            <div className="ld-line">
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.2, duration: 2.3, ease }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
