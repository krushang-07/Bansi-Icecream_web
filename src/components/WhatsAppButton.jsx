import { motion, MotionConfig } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

// Your number with country code, digits only (India: 91 followed by 10 digits)
const WHATSAPP_NUMBER = "9054272531";
const MESSAGE = "Hello Bansi Ice Cream! I would like to know more.";

export default function WhatsAppButton() {
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <MotionConfig reducedMotion="user">
      <motion.a
        className="wa"
        href={link}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
      >
        <FaWhatsapp aria-hidden="true" />
      </motion.a>
    </MotionConfig>
  );
}
