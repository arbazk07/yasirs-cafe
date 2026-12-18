import type { Route } from "./+types/menu";
import { useState } from "react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { MenuItemCard } from "~/components/menu-item-card/menu-item-card";
import { SITE_CONFIG } from "~/config/site";
import { menuItems, categories } from "~/data/menu-items";
import styles from "./menu.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Menu - ${SITE_CONFIG.brandName} | Chai, Paratha & More` },
    {
      name: "description",
      content:
        "Browse our full menu of fresh chai, hot parathas, tea time snacks, and coming soon burgers. View prices and order on WhatsApp.",
    },
  ];
}

const SPICE_FILTERS = ["all", "mild", "medium", "hot"] as const;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [spiceFilter, setSpiceFilter] = useState<(typeof SPICE_FILTERS)[number]>("all");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilters = (item: (typeof menuItems)[number]) => {
    const matchesSpice = spiceFilter === "all" || item.spiceLevel === spiceFilter;
    if (!matchesSpice) return false;
    if (!normalizedQuery) return true;
    const haystack = `${item.name} ${item.description} ${item.category} ${(item.addOns || []).join(" ")}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const filteredItems = menuItems.filter(matchesFilters);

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
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1.25rem", alignItems: "center" }}>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chai, paratha, snacks, or add-ons..."
            aria-label="Search menu items"
            style={{
              flex: "1 1 240px",
              padding: "0.65rem 0.9rem",
              borderRadius: "0.5rem",
              border: "1px solid var(--color-neutral-6, #d1d5db)",
              background: "var(--color-neutral-1, #fff)",
              color: "inherit",
            }}
          />
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {SPICE_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                className={`${styles.categoryButton} ${spiceFilter === level ? styles.active : ""}`}
                onClick={() => setSpiceFilter(level)}
              >
                {level === "all" ? "All Spice" : level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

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

        {filteredItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
            <p>No menu items match your current filter.</p>
            <button
              type="button"
              className={styles.categoryButton}
              onClick={() => {
                setSearchQuery("");
                setSpiceFilter("all");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          categories.map((category) => {
            const categoryItems = filteredItems.filter((item) => item.category === category);
            if (categoryItems.length === 0) return null;
            return (
              <section key={category} id={category.toLowerCase().replace(/\s+/g, "-")} className={styles.categorySection}>
                <div className={styles.categoryHeader}>
                  <h2 className={styles.categoryTitle}>{category}</h2>
                  {category === "Coming Soon Burgers and Fast Food" && (
                    <p className={styles.categoryDescription}>
                      Exciting new items launching soon! Click &ldquo;Notify Me&rdquo; to get updates on WhatsApp.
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
          })
        )}

        <div className={styles.allergenNote}>
          <strong>Allergen Notice:</strong> Dairy, gluten, eggs, and nuts may be present in our kitchen. Please inform
          staff of any allergies.
        </div>
      </div>

      <Footer />
    </div>
  );
}
