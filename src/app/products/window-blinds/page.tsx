import Link from "next/link";
import styles from "../products.module.css";

export const metadata = {
  title: "Luxury Window Blinds | Products | AAYAM INTERIO",
  description: "Motorized window treatments, custom wooden blinds, and blackout shades for the ultimate control of light and privacy.",
};

export default function WindowBlindsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Window Blinds"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Exclusive Products
          </span>
          <h1 className={styles.heroTitle}>
            Window
            <br />
            <span className={styles.italic}>Blinds</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800" alt="Window Treatments" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Light Architecture</h2>
            <p className={styles.serviceDesc}>
              A window treatment should act as a natural extension of the room's architecture. Our bespoke blinds and shades offer uncompromising aesthetic refinement alongside state-of-the-art motorized light control.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Seamless Integration</span>
          <h2 className={styles.approachText}>
            We conceal the mechanics and highlight the materials. Our window blinds are designed to operate silently and disappear into custom architectural ceiling pockets.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" alt="Motorized Systems" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Motorized Automation</h3>
          <p className={styles.featureDesc}>Whisper-quiet motors integrated with your smart home or corporate automation system, allowing you to orchestrate natural light effortlessly.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=600" alt="Wooden Venetians" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Bespoke Wood Blinds</h3>
          <p className={styles.featureDesc}>Crafted from sustainably sourced hardwoods, stained to perfectly match your flooring or custom cabinetry for a unified interior language.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&q=80&w=600" alt="Sheer Elegance" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Sheer Elegance</h3>
          <p className={styles.featureDesc}>Dual-layered shading systems that offer a soft, diffused glow during the day and absolute blackout privacy at night.</p>
        </div>
      </section>
    </>
  );
}
