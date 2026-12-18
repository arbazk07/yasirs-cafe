import type { Route } from "./+types/gallery";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { galleryImages } from "~/data/gallery";
import styles from "./gallery.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Gallery - Yasirs Cafa | Food Photography" },
    {
      name: "description",
      content: "Browse our gallery of delicious chai, parathas, and snacks. See what makes Yasirs Cafa special.",
    },
  ];
}

export default function Gallery() {
  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Gallery</h1>
        <p className={styles.subtitle}>A visual journey through our kitchen and offerings</p>
      </section>

      <div className={styles.content}>
        <div className={styles.grid}>
          {galleryImages.map((image) => (
            <div key={image.id} className={styles.imageCard}>
              <img src={image.url} alt={image.caption} className={styles.image} loading="lazy" />
              <div className={styles.overlay}>
                <p className={styles.caption}>{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
