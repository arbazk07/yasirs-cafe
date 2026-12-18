import type { Route } from "./+types/contact";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Star, ShoppingBag, Send } from "lucide-react";
import { Header } from "~/components/header/header";
import { Footer } from "~/components/footer/footer";
import { Button } from "~/components/ui/button/button";
import { Input } from "~/components/ui/input/input";
import { Textarea } from "~/components/ui/textarea/textarea";
import { Label } from "~/components/ui/label/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs/tabs";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group/radio-group";
import { menuItems } from "~/data/menu-items";
import styles from "./contact.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact Us - Yasirs Cafa | Get in Touch" },
    {
      name: "description",
      content: "Contact Yasirs Cafa for inquiries, feedback, or reservations. We are here to help!",
    },
  ];
}

type FormType = 'general' | 'feedback' | 'order';

export default function Contact() {
  const [activeTab, setActiveTab] = useState<FormType>('general');
  const [rating, setRating] = useState(5);
  const [orderItems, setOrderItems] = useState<{[key: string]: number}>({});
  
  const [generalForm, setGeneralForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [feedbackForm, setFeedbackForm] = useState({
    name: "",
    phone: "",
    email: "",
    feedback: "",
  });

  const [orderForm, setOrderForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `*General Inquiry*\n\nName: ${generalForm.name}\nPhone: ${generalForm.phone}\nMessage: ${generalForm.message}`;
    window.open(`https://wa.me/971XXXXXXXXX?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `*Customer Feedback*\n\nName: ${feedbackForm.name}\nPhone: ${feedbackForm.phone}\nEmail: ${feedbackForm.email}\nRating: ${rating}/5 ⭐\n\nFeedback:\n${feedbackForm.feedback}`;
    window.open(`https://wa.me/971XXXXXXXXX?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderList = Object.entries(orderItems)
      .filter(([_, qty]) => qty > 0)
      .map(([itemId, qty]) => {
        const item = menuItems.find(m => m.id === itemId);
        return `${qty}x ${item?.name} - AED ${((item?.price || 0) * qty).toFixed(2)}`;
      })
      .join('\n');
    
    const total = Object.entries(orderItems)
      .reduce((sum, [itemId, qty]) => {
        const item = menuItems.find(m => m.id === itemId);
        return sum + (item?.price || 0) * qty;
      }, 0);

    const whatsappMessage = `*Food Order*\n\nName: ${orderForm.name}\nPhone: ${orderForm.phone}\nDelivery Address: ${orderForm.address}\n\nOrder Items:\n${orderList}\n\nTotal: AED ${total.toFixed(2)}\n\nSpecial Instructions:\n${orderForm.notes || 'None'}`;
    window.open(`https://wa.me/971XXXXXXXXX?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
  };

  const updateOrderQuantity = (itemId: string, quantity: number) => {
    setOrderItems(prev => ({
      ...prev,
      [itemId]: Math.max(0, quantity)
    }));
  };

  const getTotalItems = () => {
    return Object.values(orderItems).reduce((sum, qty) => sum + qty, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(orderItems)
      .reduce((sum, [itemId, qty]) => {
        const item = menuItems.find(m => m.id === itemId);
        return sum + (item?.price || 0) * qty;
      }, 0);
  };

  return (
    <div className={styles.container}>
      <Header />

      <section className={styles.hero}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.subtitle}>We'd love to hear from you</p>
      </section>

      <div className={styles.content}>
        <div className={styles.grid}>
          <div className={styles.sidebar}>
            <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <Phone size={24} />
              </div>
              <div className={styles.infoContent}>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+971-XX-XXX-XXXX">+971-XX-XXX-XXXX</a>
                </p>
                <p>WhatsApp: +971-XX-XXX-XXXX</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <Mail size={24} />
              </div>
              <div className={styles.infoContent}>
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@yasirscafa.com">info@yasirscafa.com</a>
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <MapPin size={24} />
              </div>
              <div className={styles.infoContent}>
                <h3>Address</h3>
                <p>
                  [Your Street Address]
                  <br />
                  Dubai, UAE
                </p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>
                <Clock size={24} />
              </div>
              <div className={styles.infoContent}>
                <h3>Hours</h3>
                <p>
                  Mon-Thu: 8 AM - 12 AM
                  <br />
                  Fri-Sat: 8 AM - 2 AM
                  <br />
                  Sun: 8 AM - 12 AM
                </p>
              </div>
            </div>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>4.9</div>
                <div className={styles.statLabel}>Average Rating</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>1000+</div>
                <div className={styles.statLabel}>Happy Customers</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>WhatsApp Support</div>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as FormType)}>
              <TabsList className={styles.tabsList}>
                <TabsTrigger value="general" className={styles.tabTrigger}>
                  <MessageCircle size={18} />
                  <span>General Inquiry</span>
                </TabsTrigger>
                <TabsTrigger value="feedback" className={styles.tabTrigger}>
                  <Star size={18} />
                  <span>Feedback</span>
                </TabsTrigger>
                <TabsTrigger value="order" className={styles.tabTrigger}>
                  <ShoppingBag size={18} />
                  <span>Order Food</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="general" className={styles.tabContent}>
                <h2 className={styles.formTitle}>Send us a message</h2>
                <form className={styles.form} onSubmit={handleGeneralSubmit}>
                  <div>
                    <Label htmlFor="general-name">Name</Label>
                    <Input
                      id="general-name"
                      type="text"
                      placeholder="Your name"
                      value={generalForm.name}
                      onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="general-phone">Phone</Label>
                    <Input
                      id="general-phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={generalForm.phone}
                      onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="general-message">Message</Label>
                    <Textarea
                      id="general-message"
                      placeholder="How can we help you?"
                      rows={5}
                      value={generalForm.message}
                      onChange={(e) => setGeneralForm({ ...generalForm, message: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className={styles.submitButton}>
                    <Send size={18} />
                    Send Message
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="feedback" className={styles.tabContent}>
                <h2 className={styles.formTitle}>Share Your Experience</h2>
                <form className={styles.form} onSubmit={handleFeedbackSubmit}>
                  <div>
                    <Label htmlFor="feedback-name">Name</Label>
                    <Input
                      id="feedback-name"
                      type="text"
                      placeholder="Your name"
                      value={feedbackForm.name}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formCol}>
                      <Label htmlFor="feedback-phone">Phone</Label>
                      <Input
                        id="feedback-phone"
                        type="tel"
                        placeholder="Phone number"
                        value={feedbackForm.phone}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className={styles.formCol}>
                      <Label htmlFor="feedback-email">Email (Optional)</Label>
                      <Input
                        id="feedback-email"
                        type="email"
                        placeholder="your@email.com"
                        value={feedbackForm.email}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Rating</Label>
                    <div className={styles.ratingContainer}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`${styles.starButton} ${star <= rating ? styles.starActive : ''}`}
                          onClick={() => setRating(star)}
                        >
                          <Star size={32} fill={star <= rating ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="feedback-message">Your Feedback</Label>
                    <Textarea
                      id="feedback-message"
                      placeholder="Tell us about your experience..."
                      rows={5}
                      value={feedbackForm.feedback}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, feedback: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg" className={styles.submitButton}>
                    <Send size={18} />
                    Submit Feedback
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="order" className={styles.tabContent}>
                <h2 className={styles.formTitle}>Order Your Favorites</h2>
                <form className={styles.form} onSubmit={handleOrderSubmit}>
                  <div className={styles.menuSection}>
                    <Label>Select Items</Label>
                    <div className={styles.menuGrid}>
                      {menuItems.slice(0, 8).map((item) => (
                        <div key={item.id} className={styles.menuItem}>
                          <div className={styles.menuItemInfo}>
                            <img src={item.image} alt={item.name} className={styles.menuItemImage} />
                            <div className={styles.menuItemDetails}>
                              <h4 className={styles.menuItemName}>{item.name}</h4>
                              <p className={styles.menuItemPrice}>AED {item.price.toFixed(2)}</p>
                            </div>
                          </div>
                          <div className={styles.quantityControl}>
                            <button
                              type="button"
                              className={styles.quantityButton}
                              onClick={() => updateOrderQuantity(item.id, (orderItems[item.id] || 0) - 1)}
                            >
                              −
                            </button>
                            <span className={styles.quantityValue}>{orderItems[item.id] || 0}</span>
                            <button
                              type="button"
                              className={styles.quantityButton}
                              onClick={() => updateOrderQuantity(item.id, (orderItems[item.id] || 0) + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {getTotalItems() > 0 && (
                    <>
                      <div className={styles.orderSummary}>
                        <div className={styles.summaryRow}>
                          <span>Total Items:</span>
                          <span className={styles.summaryValue}>{getTotalItems()}</span>
                        </div>
                        <div className={styles.summaryRow}>
                          <span>Total Price:</span>
                          <span className={styles.summaryValue}>AED {getTotalPrice().toFixed(2)}</span>
                        </div>
                      </div>

                      <div className={styles.formRow}>
                        <div className={styles.formCol}>
                          <Label htmlFor="order-name">Name</Label>
                          <Input
                            id="order-name"
                            type="text"
                            placeholder="Your name"
                            value={orderForm.name}
                            onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className={styles.formCol}>
                          <Label htmlFor="order-phone">Phone</Label>
                          <Input
                            id="order-phone"
                            type="tel"
                            placeholder="Phone number"
                            value={orderForm.phone}
                            onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="order-address">Delivery Address</Label>
                        <Input
                          id="order-address"
                          type="text"
                          placeholder="Street, Building, Apartment"
                          value={orderForm.address}
                          onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="order-notes">Special Instructions (Optional)</Label>
                        <Textarea
                          id="order-notes"
                          placeholder="Any special requests or dietary requirements?"
                          rows={3}
                          value={orderForm.notes}
                          onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                        />
                      </div>

                      <Button type="submit" size="lg" className={styles.submitButton}>
                        <ShoppingBag size={18} />
                        Place Order via WhatsApp
                      </Button>
                    </>
                  )}
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <div className={styles.mapSection}>
          <h2 className={styles.sectionTitle}>Find Us</h2>
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.8636626926437!2d55.27129397549283!3d25.186468932453387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69d2b2b2b2b3%3A0x1234567890abcdef!2sDubai%20Marina!5e0!3m2!1sen!2sae!4v1234567890123!5m2!1sen!2sae"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: 'var(--radius-4)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
