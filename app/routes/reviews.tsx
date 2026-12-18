import type { Route } from "./+types/reviews";
import { Star } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { Button } from "~/components/ui/button/button";
import { reviews } from "~/data/reviews";
import styles from "./reviews.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Reviews - Yasirs Cafa | Customer Testimonials" },
    {
      name: "description",
      content: "Read what our customers say about Yasirs Cafa. See why people love our chai, parathas, and service.",
    },
  ];
}

export default function Reviews() {
  const handleGoogleReview = () => {
    window.open("https://www.google.com/maps", "_blank");
  };

  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Customer Reviews</h1>
        <p className={styles.subtitle}>Hear what our customers have to say</p>
      </section>

      <div className={styles.content}>
        <div className={styles.ratingOverview}>
          <div className={styles.overallRating}>5.0</div>
          <div className={styles.stars}>
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
            <Star fill="currentColor" size={32} />
          </div>
          <p className={styles.reviewCount}>Based on {reviews.length} reviews</p>
        </div>

        <div className={styles.reviewsList}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <div className={styles.reviewAuthor}>{review.author}</div>
                <div className={styles.reviewStars}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} fill="currentColor" size={16} />
                  ))}
                </div>
              </div>
              <p className={styles.reviewText}>"{review.text}"</p>
              <p className={styles.reviewDate}>{new Date(review.date).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Loved it?</h2>
          <p className={styles.ctaText}>Share your experience and help others discover Yasirs Cafa</p>
          <Button size="lg" onClick={handleGoogleReview}>
            Leave a Google Review
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
