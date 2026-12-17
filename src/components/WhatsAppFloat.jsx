import "./WhatsAppFloat.css";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/6281934362988"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat WhatsApp Bali Sunaran"
    >
      <FaWhatsapp className="wa-icon" aria-hidden="true" />
    </a>
  );
}

export default WhatsAppFloat;