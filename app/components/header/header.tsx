import { Link } from "react-router";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "~/components/ui/button/button";
import { ColorSchemeToggle } from "~/components/ui/color-scheme-toggle/color-scheme-toggle";
import styles from "./header.module.css";
import { useState } from "react";

const PHONE_NUMBER = "+92-XXX-XXXXXXX";
const WHATSAPP_NUMBER = "92XXXXXXXXXX";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I want to order from Yasirs Cafa`, "_blank");
  };

  const handleCallClick = () => {
    window.location.href = `tel:${PHONE_NUMBER}`;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Yasirs Cafe
        </Link>

        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/menu" className={styles.navLink}>
            Menu
          </Link>
          <Link to="/about" className={styles.navLink}>
            About
          </Link>
          <Link to="/gallery" className={styles.navLink}>
            Gallery
          </Link>
          <Link to="/reviews" className={styles.navLink}>
            Reviews
          </Link>
          <Link to="/locations" className={styles.navLink}>
            Locations
          </Link>
          <Link to="/contact" className={styles.navLink}>
            Contact
          </Link>
        </nav>

        <div className={styles.actions}>
          <ColorSchemeToggle />
          <Button variant="outline" size="sm" onClick={handleCallClick}>
            <Phone size={16} />
            Call
          </Button>
          <Button size="sm" onClick={handleWhatsAppClick} className={styles.button}>
            <MessageCircle size={16} />
            Order Now
          </Button>
          <button className={styles.mobileMenuButton} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className={styles.mobileMenu}>
          <Link to="/" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link to="/menu" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Menu
          </Link>
          <Link to="/about" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>
          <Link to="/gallery" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Gallery
          </Link>
          <Link to="/reviews" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Reviews
          </Link>
          <Link to="/locations" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Locations
          </Link>
          <Link to="/contact" className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
