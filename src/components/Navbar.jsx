import { useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight, FiShoppingBag } from "react-icons/fi";

import logo from "../assets/images/logo.png";
import "./Navbar.css";

const links = [
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Journey", path: "/journey" },
  { name: "Business", path: "/business" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1150) {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="bn" ref={menuRef}>
      <motion.div
        className="bn-bar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
      >
        <Link to="/" className="bn-logo" onClick={closeMenu}>
          <img src={logo} alt="Bansi Ice Cream" />
        </Link>

        <nav className="bn-links">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} onClick={closeMenu}>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="bn-actions">
          <Link to="/products" className="bn-btn bn-cream" onClick={closeMenu}>
            <FiShoppingBag /> Our flavours
          </Link>

          <Link to="/business" className="bn-btn bn-white" onClick={closeMenu}>
            Partner with us
          </Link>

          <button
            type="button"
            className="bn-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="bn-mobile-menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="bn-mobile-menu"
            className="bn-menu"
            initial={{ opacity: 0, y: -15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {[{ name: "Home", path: "/" }, ...links].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
              >
                {link.name}
                <FiArrowUpRight />
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
