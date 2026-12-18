import { useState } from "react";
import { Flame, ShoppingBag } from "lucide-react";
import type { MenuItem } from "~/data/menu-items";
import { SITE_CONFIG, buildWhatsAppUrl, formatPrice } from "~/config/site";
import { useCart } from "~/context/cart-context";
import styles from "./menu-item-card.module.css";

interface MenuItemCardProps {
  item: MenuItem;
  className?: string;
}

export function MenuItemCard({ item, className }: MenuItemCardProps) {
  const { addItem, setIsOpen } = useCart();
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const toggleAddOn = (addOn: string) => {
    setSelectedAddOns((prev) => (prev.includes(addOn) ? prev.filter((a) => a !== addOn) : [...prev, addOn]));
  };

  const handleAddToCart = () => {
    addItem(item, selectedAddOns);
    setIsOpen(true);
  };

  const handleNotifyClick = () => {
    const message = `Hi, I want to be notified when ${item.name} is available at ${SITE_CONFIG.brandName}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const getSpiceIcon = (level: string) => {
    switch (level) {
      case "mild":
        return <Flame size={14} />;
      case "medium":
        return (
          <>
            <Flame size={14} />
            <Flame size={14} />
          </>
        );
      case "hot":
        return (
          <>
            <Flame size={14} />
            <Flame size={14} />
            <Flame size={14} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`${styles.card} ${className || ""}`}>
      <div className={styles.imageWrapper}>
        {item.image && <img src={item.image} alt={item.name} className={styles.image} loading="lazy" />}
        {item.comingSoon && <div className={styles.comingSoonBadge}>Coming Soon</div>}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.name}>{item.name}</h3>
          {(item.spiceLevel || item.dietary) && (
            <div className={styles.badges}>
              {item.spiceLevel && (
                <span className={`${styles.badge} ${styles.spicy}`}>
                  {getSpiceIcon(item.spiceLevel)}
                  <span>{item.spiceLevel}</span>
                </span>
              )}
              {item.dietary?.map((diet) => (
                <span key={diet} className={styles.badge}>
                  {diet}
                </span>
              ))}
            </div>
          )}
        </div>

        <p className={styles.description}>{item.description}</p>

        {item.addOns && item.addOns.length > 0 && (
          <div className={styles.addOns}>
            <div className={styles.addOnsTitle}>Customize add-ons:</div>
            <div className={styles.addOnsList}>
              {item.addOns.map((addOn) => {
                const active = selectedAddOns.includes(addOn);
                return (
                  <button
                    type="button"
                    key={addOn}
                    className={styles.addOn}
                    onClick={() => toggleAddOn(addOn)}
                    style={active ? { outline: "2px solid currentColor", fontWeight: 700 } : undefined}
                    aria-pressed={active}
                  >
                    {active ? `✓ ${addOn}` : addOn}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.price}>{formatPrice(item.price)}</div>
        {item.comingSoon ? (
          <button type="button" className={styles.notifyButton} onClick={handleNotifyClick}>
            Notify Me
          </button>
        ) : (
          <button
            type="button"
            className={styles.notifyButton}
            onClick={handleAddToCart}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
          >
            <ShoppingBag size={15} />
            Add
          </button>
        )}
      </div>
    </div>
  );
}
