import { useEffect, useState } from "react";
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
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="bn">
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
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="bn-menu"
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
          >
            {[{ name: "Home", path: "/" }, ...links].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
              >
                {link.name} <FiArrowUpRight />
              </NavLink>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
