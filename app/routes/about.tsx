import type { Route } from "./+types/about";
import { Heart, Zap, Sparkles, Users, CheckCircle } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import styles from "./about.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Us - Yasirs Cafa | Our Story & Values" },
    {
      name: "description",
      content:
        "Learn about Yasirs Cafa - our mission to serve consistent chai and hot paratha with clean kitchen, fast service, and fair pricing.",
    },
  ];
}

export default function About() {
  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.content}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Story</h2>
          <p className={styles.story}>
            We started with one goal: serve consistent chai and hot paratha every day. Clean kitchen, fast service, and
            the same taste every time.
          </p>
          <p className={styles.story}>
            From our first cup to thousands served, we've stayed true to our roots. Every morning, we brew fresh chai
            with the same care. Every paratha is made on the tawa with attention to detail. We believe in simple, honest
            food done right.
          </p>
          <p className={styles.story}>
            Our kitchen is our pride. We maintain the highest standards of hygiene because we serve our customers the
            same food we'd serve our families. Fast service doesn't mean compromising on quality - it means respecting
            your time while delivering excellence.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Heart size={32} />
              </div>
              <h3 className={styles.valueTitle}>Taste</h3>
              <p className={styles.valueText}>Authentic flavors that remind you of home</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Sparkles size={32} />
              </div>
              <h3 className={styles.valueTitle}>Hygiene</h3>
              <p className={styles.valueText}>Clean kitchen, fresh ingredients, every time</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Zap size={32} />
              </div>
              <h3 className={styles.valueTitle}>Speed</h3>
              <p className={styles.valueText}>Quick service without compromising quality</p>
            </div>
            <div className={styles.valueCard}>
              <div className={styles.valueIcon}>
                <Users size={32} />
              </div>
              <h3 className={styles.valueTitle}>Hospitality</h3>
              <p className={styles.valueText}>Warm, friendly service that makes you feel at home</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Our Promise</h2>
          <ul className={styles.promiseList}>
            <li className={styles.promiseItem}>
              <CheckCircle className={styles.promiseIcon} size={24} />
              <div className={styles.promiseContent}>
                <h3>Fresh Ingredients</h3>
                <p>We source quality ingredients daily and prepare everything fresh in our kitchen</p>
              </div>
            </li>
            <li className={styles.promiseItem}>
              <CheckCircle className={styles.promiseIcon} size={24} />
              <div className={styles.promiseContent}>
                <h3>Hot Serving</h3>
                <p>Your chai is brewed fresh and your paratha comes straight from the tawa to your plate</p>
              </div>
            </li>
            <li className={styles.promiseItem}>
              <CheckCircle className={styles.promiseIcon} size={24} />
              <div className={styles.promiseContent}>
                <h3>Fair Pricing</h3>
                <p>Quality food at honest prices - we believe great taste should be accessible to everyone</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <section className={styles.hero}>
        <h1 className={styles.title}>Built around chai and comfort</h1>
        <p className={styles.subtitle}>Our story, values, and promise to you</p>
      </section>

      <Footer />
    </div>
  );
}
