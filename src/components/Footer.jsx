import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  FiInstagram,
  FiFacebook,
  FiArrowUpRight,
  FiArrowUp,
} from "react-icons/fi";
import logo from "../assets/images/logo.png";
import "./Footer.css";

const INSTAGRAM_URL = "https://www.instagram.com/bansi_icecream/";
const FACEBOOK_URL = ""; // add your Facebook page link to show it

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="ft">
        <div className="ft-drip" aria-hidden="true" />

        <div className="ft-cta">
          <h2>Bring Bansi to your town.</h2>
          <Link to="/business" className="ft-btn">
            Partner with us <FiArrowUpRight />
          </Link>
        </div>

        <div className="ft-main">
          <div>
            <Link to="/" className="ft-logo">
              <img src={logo} alt="Bansi Ice Cream" />
            </Link>
            <p>Making every moment a little sweeter.</p>
          </div>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/products">Our Products</Link>
            <Link to="/journey">Our Journey</Link>
          </nav>

          <nav aria-label="Connect">
            <h4>Connect</h4>
            <Link to="/business">Business Enquiry</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>

          <div>
            <h4>Follow us</h4>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <FiInstagram /> @bansi_icecream
            </a>
            {FACEBOOK_URL && (
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
                <FiFacebook /> Facebook
              </a>
            )}
          </div>
        </div>

        <div className="ft-word" aria-hidden="true">
          {"BANSI".split("").map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <div className="ft-bottom">
          <span>
            © {new Date().getFullYear()} Bansi Ice Cream. All rights reserved.
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top <FiArrowUp />
          </button>
        </div>
      </footer>
    </MotionConfig>
  );
}
