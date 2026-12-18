import type { Route } from "./+types/menu";
import { useState } from "react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { MenuItemCard } from "~/components/menu-item-card/menu-item-card";
import { menuItems, categories } from "~/data/menu-items";
import styles from "./menu.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Menu - Yasirs Cafa | Chai, Paratha & More" },
    {
      name: "description",
      content:
        "Browse our full menu of fresh chai, hot parathas, tea time snacks, and coming soon burgers. View prices and order on WhatsApp.",
    },
  ];
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const scrollToCategory = (category: string) => {
    setActiveCategory(category);
    const element = document.getElementById(category.toLowerCase().replace(/\s+/g, "-"));
    if (element) {
      const offset = 150;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Our Menu</h1>
        <p className={styles.subtitle}>Fresh ingredients, authentic flavors, and consistent quality in every dish</p>
      </section>

      <div className={styles.content}>
        <div className={styles.categories}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.categoryButton} ${activeCategory === category ? styles.active : ""}`}
              onClick={() => scrollToCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {categories.map((category) => {
          const categoryItems = menuItems.filter((item) => item.category === category);
          return (
            <section key={category} id={category.toLowerCase().replace(/\s+/g, "-")} className={styles.categorySection}>
              <div className={styles.categoryHeader}>
                <h2 className={styles.categoryTitle}>{category}</h2>
                {category === "Coming Soon Burgers and Fast Food" && (
                  <p className={styles.categoryDescription}>
                    Exciting new items launching soon! Click "Notify Me" to get updates on WhatsApp.
                  </p>
                )}
              </div>
              <div className={styles.grid}>
                {categoryItems.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          );
        })}

        <div className={styles.allergenNote}>
          <strong>Allergen Notice:</strong> Dairy, gluten, eggs, and nuts may be present in our kitchen. Please inform
          staff of any allergies.
        </div>
      </div>

      <Footer />
    </div>
  );
}
