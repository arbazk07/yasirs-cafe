import { Phone, MessageCircle, MapPin, Menu as MenuIcon } from "lucide-react";
import { Link } from "react-router";
import styles from "./mobile-action-bar.module.css";

const PHONE_NUMBER = "+971-XX-XXX-XXXX";
const WHATSAPP_NUMBER = "971XXXXXXXXX";

export function MobileActionBar() {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I want to order from Yasirs Cafa`, "_blank");
  };

  const handleCallClick = () => {
    window.location.href = `tel:${PHONE_NUMBER}`;
  };

  const handleDirectionsClick = () => {
    window.open("https://maps.google.com/?q=Your+Restaurant+Location", "_blank");
  };

  return (
    <div className={styles.bar}>
      <button className={styles.button} onClick={handleCallClick}>
        <Phone size={20} />
        <span>Call</span>
      </button>
      <button className={styles.button} onClick={handleDirectionsClick}>
        <MapPin size={20} />
        <span>Directions</span>
      </button>
      <Link to="/menu" className={styles.button}>
        <MenuIcon size={20} />
        <span>Menu</span>
      </Link>
      <button className={`${styles.button} ${styles.primary}`} onClick={handleWhatsAppClick}>
        <MessageCircle size={20} />
        <span>Order</span>
      </button>
    </div>
  );
}
