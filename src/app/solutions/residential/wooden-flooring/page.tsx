import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Wooden Flooring | Residential Solutions | AAYAM INTERIO",
  description: "Master-crafted bespoke wooden flooring utilizing premium global hardwoods for unparalleled grandeur.",
};

export default function WoodenFlooringPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Wooden Flooring"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Residential Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Wooden
            <br />
            <span className={styles.italic}>Flooring</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800" alt="Bespoke Millwork and Flooring" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Global Hardwoods</h2>
            <p className={styles.serviceDesc}>
              Master-crafted bespoke cabinetry, architectural wall cladding, and custom wooden flooring. We utilize premium global hardwoods to infuse unparalleled grandeur and warmth into your private quarters.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Grounding Elegance</span>
          <h2 className={styles.approachText}>
            The foundation of any majestic room begins underfoot. We source the rarest global hardwoods to ground your space in uncompromising warmth and character.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=600" alt="Global Hardwoods" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Global Hardwoods</h3>
          <p className={styles.featureDesc}>Importing sustainably sourced French Oak, Brazilian Walnut, and Burmese Teak to ensure your floors possess a patina that grows richer with time.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=600" alt="Marquetry" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Bespoke Marquetry</h3>
          <p className={styles.featureDesc}>Intricate, hand-cut inlay patterns and custom parquetry designed specifically to complement the architectural geometry of your estate.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600" alt="Acoustic Underlayment" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Acoustic Underlayment</h3>
          <p className={styles.featureDesc}>Beyond aesthetics, we engineer our flooring systems with high-density acoustic dampening to ensure a solid, silent footfall throughout your home.</p>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Lay the foundation of luxury.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Discuss Flooring Options
        </Link>
      </section>
    </>
  );
}
