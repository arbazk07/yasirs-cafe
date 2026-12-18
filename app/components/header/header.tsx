import { Link } from "react-router";
import { Menu, X, Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "~/components/ui/button/button";
import { ColorSchemeToggle } from "~/components/ui/color-scheme-toggle/color-scheme-toggle";
import { SITE_CONFIG, buildWhatsAppUrl } from "~/config/site";
import { useCart } from "~/context/cart-context";
import styles from "./header.module.css";
import { useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/order", label: "Order" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/locations", label: "Locations" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, setIsOpen } = useCart();

  const handleWhatsAppClick = () => {
    window.open(buildWhatsAppUrl(`Hi, I want to order from ${SITE_CONFIG.brandName}`), "_blank", "noopener,noreferrer");
  };

  const handleCallClick = () => {
    window.location.href = `tel:${SITE_CONFIG.phoneHref}`;
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          {SITE_CONFIG.brandName}
        </Link>

        <nav className={styles.nav}>
          {NAV_LINKS.map((item) => (
            <Link key={item.to} to={item.to} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <ColorSchemeToggle />
          <Button variant="outline" size="sm" onClick={() => setIsOpen(true)} aria-label="Open order cart">
            <ShoppingBag size={16} />
            {totalCount > 0 ? `Cart (${totalCount})` : "Cart"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleCallClick}>
            <Phone size={16} />
            Call
          </Button>
          <Button size="sm" onClick={handleWhatsAppClick} className={styles.button}>
            <MessageCircle size={16} />
            Order Now
          </Button>
          <button
            className={styles.mobileMenuButton}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className={styles.mobileMenu}>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={styles.mobileNavLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
