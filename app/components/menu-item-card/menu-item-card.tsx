import { Flame } from "lucide-react";
import type { MenuItem } from "~/data/menu-items";
import styles from "./menu-item-card.module.css";

interface MenuItemCardProps {
  item: MenuItem;
  className?: string;
}

const WHATSAPP_NUMBER = "971XXXXXXXXX";

export function MenuItemCard({ item, className }: MenuItemCardProps) {
  const handleNotifyClick = () => {
    const message = `Hi, I want to be notified when ${item.name} is available at Yasirs Cafa`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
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
            <div className={styles.addOnsTitle}>Add-ons available:</div>
            <div className={styles.addOnsList}>
              {item.addOns.map((addOn) => (
                <span key={addOn} className={styles.addOn}>
                  {addOn}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.price}>AED {item.price}</div>
        {item.comingSoon && (
          <button className={styles.notifyButton} onClick={handleNotifyClick}>
            Notify Me
          </button>
        )}
      </div>
    </div>
  );
}
