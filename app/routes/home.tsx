import type { Route } from "./+types/home";
import { Link } from "react-router";
import { MessageCircle, Phone, Zap, Heart, Sparkles, Users, Clock, MapPin, Star } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { MenuItemCard } from "~/components/menu-item-card/menu-item-card";
import { Button } from "~/components/ui/button/button";
import { bestSellers, menuItems } from "~/data/menu-items";
import { reviews } from "~/data/reviews";
import styles from "./home.module.css";

const WHATSAPP_NUMBER = "971XXXXXXXXX";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Yasirs Cafa - Fresh Chai & Hot Paratha | Best Chai Near Me" },
    {
      name: "description",
      content:
        "Fresh chai, hot paratha, and tea time snacks. Dine in or takeaway. Fast service, hygienic kitchen. Order now on WhatsApp!",
    },
    {
      name: "keywords",
      content: "chai, paratha, breakfast, tea time snacks, best chai near me, paratha restaurant, takeaway chai",
    },
  ];
}

export default function Home() {
  const handleWhatsAppOrder = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I want to order from Yasirs Cafa`, "_blank");
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeadline}>Fresh chai. Hot paratha. Made for your everyday cravings.</h1>
          <p className={styles.heroSubtext}>Dine in or takeaway. Fast service. Hygienic kitchen.</p>

          <div className={styles.heroCtas}>
            <Button size="lg" onClick={handleWhatsAppOrder}>
              <MessageCircle size={20} />
              Order on WhatsApp
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/menu">View Menu</Link>
            </Button>
          </div>

          <div className={styles.highlights}>
            <span className={styles.chip}>Freshly brewed</span>
            <span className={styles.chip}>Hot tawa paratha</span>
            <span className={styles.chip}>Tea time snacks</span>
            <span className={styles.chip}>Family seating</span>
          </div>
        </div>
      </header>

      {/* Best Sellers */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Best Sellers</h2>
          <p className={styles.sectionSubtitle}>Our most loved items that keep customers coming back</p>
        </div>
        <div className={styles.grid}>
          {bestSellers.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Why People Love Us */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Why People Love Us</h2>
        </div>
        <div className={styles.benefitsGrid}>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>
              <Zap size={32} />
            </div>
            <h3 className={styles.benefitTitle}>Speed</h3>
            <p className={styles.benefitText}>Quick service that respects your time</p>
          </div>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>
              <Heart size={32} />
            </div>
            <h3 className={styles.benefitTitle}>Taste</h3>
            <p className={styles.benefitText}>Authentic flavors in every bite</p>
          </div>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>
              <Sparkles size={32} />
            </div>
            <h3 className={styles.benefitTitle}>Cleanliness</h3>
            <p className={styles.benefitText}>Hygienic kitchen, fresh ingredients</p>
          </div>
          <div className={styles.benefitCard}>
            <div className={styles.benefitIcon}>
              <Users size={32} />
            </div>
            <h3 className={styles.benefitTitle}>Friendly Staff</h3>
            <p className={styles.benefitText}>Warm hospitality every visit</p>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Menu Preview</h2>
          <p className={styles.sectionSubtitle}>Explore our delicious offerings</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.categoryPreview}>
            <h3 className={styles.categoryTitle}>Chai & Tea</h3>
            <div className={styles.categoryItems}>
              {menuItems
                .filter((item) => item.category === "Chai and Tea")
                .slice(0, 4)
                .map((item) => (
                  <div key={item.id} className={styles.categoryItem}>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.itemPrice}>AED {item.price}</div>
                  </div>
                ))}
            </div>
          </div>

          <div className={styles.categoryPreview}>
            <h3 className={styles.categoryTitle}>Parathas</h3>
            <div className={styles.categoryItems}>
              {menuItems
                .filter((item) => item.category === "Parathas")
                .slice(0, 4)
                .map((item) => (
                  <div key={item.id} className={styles.categoryItem}>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.itemPrice}>AED {item.price}</div>
                  </div>
                ))}
            </div>
          </div>

          <div className={styles.categoryPreview}>
            <h3 className={styles.categoryTitle}>Coming Soon: Burgers</h3>
            <div className={styles.categoryItems}>
              {menuItems
                .filter((item) => item.comingSoon)
                .slice(0, 4)
                .map((item) => (
                  <div key={item.id} className={styles.categoryItem}>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.itemPrice}>Coming Soon</div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "var(--space-6)" }}>
          <Button asChild size="lg">
            <Link to="/menu">View Full Menu</Link>
          </Button>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.section}>
        <div className={styles.storySection}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>Chai and Paratha Story</h2>
            <p className={styles.storyText}>
              We started with one goal: serve consistent chai and hot paratha every day. Clean kitchen, fast service,
              and the same taste every time.
            </p>
            <p className={styles.storyText}>
              From our first cup to thousands served, we've stayed true to our promise of fresh ingredients, hot
              serving, and fair pricing.
            </p>
            <Button asChild variant="outline">
              <Link to="/about">Read Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className={styles.section}>
        <div className={styles.socialProof}>
          <div className={styles.rating}>
            <div className={styles.stars}>
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
              <Star fill="currentColor" size={24} />
            </div>
            <span className={styles.ratingText}>5.0</span>
          </div>
          <p className={styles.reviewSnippet}>"{reviews[0].text}"</p>
          <p className={styles.reviewer}>- {reviews[0].author}</p>
          <div style={{ marginTop: "var(--space-5)" }}>
            <Button asChild variant="outline">
              <Link to="/reviews">Read All Reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Visit Us</h2>
        </div>
        <div className={styles.mapSection}>
          <div className={styles.mapPlaceholder}>
            <MapPin size={48} />
            <span style={{ marginLeft: "var(--space-3)" }}>Map will be embedded here</span>
          </div>
          <div className={styles.hoursTable}>
            <div className={styles.hourRow}>
              <span className={styles.hourDay}>Monday - Thursday</span>
              <span className={styles.hourTime}>8 AM - 12 AM</span>
            </div>
            <div className={styles.hourRow}>
              <span className={styles.hourDay}>Friday - Saturday</span>
              <span className={styles.hourTime}>8 AM - 2 AM</span>
            </div>
            <div className={styles.hourRow}>
              <span className={styles.hourDay}>Sunday</span>
              <span className={styles.hourTime}>8 AM - 12 AM</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.section}>
        <div className={styles.finalCta}>
          <h2 className={styles.finalCtaTitle}>Order in 60 seconds on WhatsApp</h2>
          <p className={styles.finalCtaText}>Quick, easy, and delicious. Your favorite chai and paratha awaits.</p>
          <button className={styles.finalCtaButton} onClick={handleWhatsAppOrder}>
            <MessageCircle size={24} />
            Order Now on WhatsApp
          </button>
          <p style={{ marginTop: "var(--space-4)", opacity: 0.9 }}>Or call us: +971-XX-XXX-XXXX</p>
        </div>
      </section>

      <Footer />
    </>
  );
}
