import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./SmoothScroll.css";

export default function SmoothScroll() {
  const lenis = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // lower lerp = longer, softer glide
    lenis.current = new Lenis({ lerp: 0.07, autoRaf: true });

    return () => {
      lenis.current.destroy();
      lenis.current = null;
    };
  }, []);

  // start each new page at the top
  useEffect(() => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
