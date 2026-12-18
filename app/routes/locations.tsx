import type { Route } from "./+types/locations";
import { MapPin, Clock, Phone, Mail, Navigation } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { SITE_CONFIG, buildWhatsAppUrl } from "~/config/site";
import styles from "./locations.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Locations & Hours - ${SITE_CONFIG.brandName} | Visit Us` },
    {
      name: "description",
      content: `Find ${SITE_CONFIG.brandName} location, opening hours, and directions. Visit us for fresh chai and hot parathas.`,
    },
  ];
}

export default function Locations() {
  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Visit Us</h1>
        <p className={styles.subtitle}>Find us, check our hours, and plan your visit</p>
      </section>

      <div className={styles.content}>
        <div className={styles.mainGrid}>
          <div className={styles.mapSection}>
            <div className={styles.mapContainer}>
              <iframe
                title={`${SITE_CONFIG.brandName} Map`}
                src={SITE_CONFIG.mapsEmbedUrl}
                style={{ width: "100%", height: "100%", minHeight: "340px", border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className={styles.quickActions}>
              <a
                href={SITE_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionButton}
              >
                <Navigation size={20} />
                Get Directions
              </a>
              <a href={`tel:${SITE_CONFIG.phoneHref}`} className={styles.actionButton}>
                <Phone size={20} />
                Call Us
              </a>
            </div>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <MapPin size={24} />
                </div>
                <h2 className={styles.cardTitle}>Our Location</h2>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.address}>
                  123 Sheikh Zayed Road<br />
                  Trade Centre District<br />
                  Dubai, UAE 12345
                </p>
                <div className={styles.landmark}>
                  <span className={styles.landmarkBadge}>Near Dubai Mall</span>
                  <span className={styles.landmarkNote}>Easy parking available</span>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <Clock size={24} />
                </div>
                <h2 className={styles.cardTitle}>Opening Hours</h2>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.hoursGrid}>
                  <div className={styles.hoursRow}>
                    <span className={styles.dayLabel}>Monday - Thursday</span>
                    <span className={styles.timeLabel}>8:00 AM - 12:00 AM</span>
                  </div>
                  <div className={styles.hoursRow}>
                    <span className={styles.dayLabel}>Friday - Saturday</span>
                    <span className={styles.timeLabel}>8:00 AM - 2:00 AM</span>
                  </div>
                  <div className={styles.hoursRow}>
                    <span className={styles.dayLabel}>Sunday</span>
                    <span className={styles.timeLabel}>8:00 AM - 12:00 AM</span>
                  </div>
                </div>
                <div className={styles.hoursNote}>
                  <span className={styles.noteIcon}>ℹ️</span>
                  <span>Hours may vary during Ramadan and public holidays</span>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <Phone size={24} />
                </div>
                <h2 className={styles.cardTitle}>Get In Touch</h2>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.contactGrid}>
                  <a href={`tel:${SITE_CONFIG.phoneHref}`} className={styles.contactLink}>
                    <Phone size={20} />
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>Phone</span>
                      <span className={styles.contactValue}>{SITE_CONFIG.phoneDisplay}</span>
                    </div>
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Hi, I have a question about ${SITE_CONFIG.brandName}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    <Phone size={20} />
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>WhatsApp</span>
                      <span className={styles.contactValue}>{SITE_CONFIG.phoneDisplay}</span>
                    </div>
                  </a>
                  <a href={`mailto:${SITE_CONFIG.email}`} className={styles.contactLink}>
                    <Mail size={20} />
                    <div className={styles.contactDetails}>
                      <span className={styles.contactLabel}>Email</span>
                      <span className={styles.contactValue}>{SITE_CONFIG.email}</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  <Navigation size={24} />
                </div>
                <h2 className={styles.cardTitle}>Getting Here</h2>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.transportOptions}>
                  <div className={styles.transportItem}>
                    <span className={styles.transportIcon}>🚗</span>
                    <div className={styles.transportInfo}>
                      <strong>By Car</strong>
                      <p>Ample parking available in front of the restaurant. Free valet service during peak hours.</p>
                    </div>
                  </div>
                  <div className={styles.transportItem}>
                    <span className={styles.transportIcon}>🚇</span>
                    <div className={styles.transportInfo}>
                      <strong>Public Transport</strong>
                      <p>5 minutes walk from Dubai Mall Metro Station. Multiple bus routes nearby.</p>
                    </div>
                  </div>
                  <div className={styles.transportItem}>
                    <span className={styles.transportIcon}>🚕</span>
                    <div className={styles.transportInfo}>
                      <strong>Taxi & Ride-Share</strong>
                      <p>Easily accessible via Uber, Careem, and local taxis. Drop-off point at main entrance.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
