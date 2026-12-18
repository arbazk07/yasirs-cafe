import { MessageCircle, Trash2, X } from "lucide-react";
import { Button } from "~/components/ui/button/button";
import { buildWhatsAppUrl, formatPrice } from "~/config/site";
import { useCart } from "~/context/cart-context";
import styles from "./cart-drawer.module.css";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, clearCart, subtotal, buildOrderMessage } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (items.length === 0) return;
    window.open(buildWhatsAppUrl(buildOrderMessage()), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className={styles.backdrop} onClick={() => setIsOpen(false)} aria-hidden="true" />
      <aside className={styles.drawer} role="dialog" aria-label="Your Order Cart">
        <div className={styles.header}>
          <h2 className={styles.title}>Your Order</h2>
          <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <p className={styles.empty}>Your order cart is empty. Add chai or parathas from the menu to get started.</p>
          ) : (
            items.map((line) => (
              <div key={line.key} className={styles.line}>
                <div>
                  <div className={styles.lineName}>{line.item.name}</div>
                  {line.addOns.length > 0 && <div className={styles.lineAddOns}>{line.addOns.join(", ")}</div>}
                  <div className={styles.lineAddOns}>{formatPrice(line.item.price * line.quantity)}</div>
                </div>
                <div className={styles.qtyControls}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(line.key, -1)}
                    aria-label={`Decrease quantity of ${line.item.name}`}
                  >
                    -
                  </button>
                  <span>{line.quantity}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => updateQuantity(line.key, 1)}
                    aria-label={`Increase quantity of ${line.item.name}`}
                  >
                    +
                  </button>
                  <button
                    className={styles.closeBtn}
                    onClick={() => removeItem(line.key)}
                    aria-label={`Remove ${line.item.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.footerActions}>
              <Button variant="outline" size="sm" onClick={clearCart}>
                Clear
              </Button>
              <Button size="sm" onClick={handleCheckout} style={{ flex: 1 }}>
                <MessageCircle size={16} />
                Order via WhatsApp
              </Button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
