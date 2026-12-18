import { Phone, MessageCircle, MapPin, Menu as MenuIcon } from "lucide-react";
import { Link } from "react-router";
import { SITE_CONFIG, buildWhatsAppUrl } from "~/config/site";
import styles from "./mobile-action-bar.module.css";

export function MobileActionBar() {
  const handleWhatsAppClick = () => {
    window.open(buildWhatsAppUrl(`Hi, I want to order from ${SITE_CONFIG.brandName}`), "_blank", "noopener,noreferrer");
  };

  const handleCallClick = () => {
    window.location.href = `tel:${SITE_CONFIG.phoneHref}`;
  };

  const handleDirectionsClick = () => {
    window.open(SITE_CONFIG.mapsDirectionsUrl, "_blank", "noopener,noreferrer");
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
