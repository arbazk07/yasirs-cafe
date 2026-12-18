import type { Route } from "./+types/order";
import { MessageCircle, Phone, Navigation } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { Button } from "~/components/ui/button/button";
import { SITE_CONFIG, buildWhatsAppUrl } from "~/config/site";
import styles from "./order.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Order Now - ${SITE_CONFIG.brandName} | WhatsApp & Phone Orders` },
    {
      name: "description",
      content: `Order fresh chai and hot parathas from ${SITE_CONFIG.brandName}. Quick ordering via WhatsApp or phone call.`,
    },
  ];
}

export default function Order() {
  const handleWhatsAppOrder = () => {
    const message = `Hi, I want to order from ${SITE_CONFIG.brandName}:\n[items]\n\nMy location is: [area]`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleCallOrder = () => {
    window.location.href = `tel:${SITE_CONFIG.phoneHref}`;
  };

  const handleDirections = () => {
    window.open(SITE_CONFIG.mapsDirectionsUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Order Now</h1>
        <p className={styles.subtitle}>Choose your preferred way to order</p>
      </section>

      <div className={styles.content}>
        <div className={styles.optionsGrid}>
          <div className={styles.optionCard}>
            <div className={styles.optionIcon}>
              <MessageCircle size={40} />
            </div>
            <h2 className={styles.optionTitle}>WhatsApp Order</h2>
            <p className={styles.optionDescription}>
              Quick and easy ordering through WhatsApp. Get instant confirmation.
            </p>
            <Button size="lg" onClick={handleWhatsAppOrder}>
              Order on WhatsApp
            </Button>
          </div>

          <div className={styles.optionCard}>
            <div className={styles.optionIcon}>
              <Phone size={40} />
            </div>
            <h2 className={styles.optionTitle}>Call to Order</h2>
            <p className={styles.optionDescription}>Speak directly with our team to place your order.</p>
            <Button size="lg" variant="outline" onClick={handleCallOrder}>
              Call Now
            </Button>
          </div>

          <div className={styles.optionCard}>
            <div className={styles.optionIcon}>
              <Navigation size={40} />
            </div>
            <h2 className={styles.optionTitle}>Pickup Directions</h2>
            <p className={styles.optionDescription}>Get directions to visit us and pick up your order.</p>
            <Button size="lg" variant="outline" onClick={handleDirections}>
              Get Directions
            </Button>
          </div>
        </div>

        <div className={styles.steps}>
          <h3 className={styles.stepsTitle}>How to Order on WhatsApp</h3>
          <div className={styles.stepsList}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <p className={styles.stepText}>Click the "Order on WhatsApp" button above</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <p className={styles.stepText}>Tell us what you'd like to order from our menu</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <p className={styles.stepText}>Share your location or specify if you're dining in</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>4</div>
              <p className={styles.stepText}>We'll confirm your order and give you an estimated time</p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>5</div>
              <p className={styles.stepText}>Enjoy your fresh chai and hot paratha!</p>
            </div>
          </div>
        </div>

        <div className={styles.integration}>
          <p>Online ordering system integration coming soon</p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
