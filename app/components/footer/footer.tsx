import { Link } from "react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.section}>
            <h3>Yasirs Cafa</h3>
            <p>Fresh chai. Hot paratha. Made for your everyday cravings.</p>
            <p>Dine in or takeaway. Fast service. Hygienic kitchen.</p>
          </div>

          <div className={styles.section}>
            <h3>Quick Links</h3>
            <div className={styles.links}>
              <Link to="/menu" className={styles.link}>
                Menu
              </Link>
              <Link to="/about" className={styles.link}>
                About Us
              </Link>
              <Link to="/gallery" className={styles.link}>
                Gallery
              </Link>
              <Link to="/reviews" className={styles.link}>
                Reviews
              </Link>
              <Link to="/order" className={styles.link}>
                Order Now
              </Link>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Contact</h3>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <Phone size={16} />
                <span>+971-XX-XXX-XXXX</span>
              </div>
              <div className={styles.contactItem}>
                <Mail size={16} />
                <span>info@yasirscafa.com</span>
              </div>
              <div className={styles.contactItem}>
                <MapPin size={16} />
                <span>Dubai, UAE</span>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h3>Hours</h3>
            <div className={styles.hours}>
              <div className={styles.hourRow}>
                <span>Mon - Thu</span>
                <span>8 AM - 12 AM</span>
              </div>
              <div className={styles.hourRow}>
                <span>Fri - Sat</span>
                <span>8 AM - 2 AM</span>
              </div>
              <div className={styles.hourRow}>
                <span>Sunday</span>
                <span>8 AM - 12 AM</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Yasirs Cafa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
