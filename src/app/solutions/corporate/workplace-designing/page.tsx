import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Workplace Designing | Corporate Solutions | AAYAM INTERIO",
  description: "Complete corporate workplace design focusing on brand integration, spatial flow, and premium materiality.",
};

export default function WorkplaceDesigningPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000"
          alt="Workplace Designing"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Corporate Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Workplace
            <br />
            <span className={styles.italic}>Designing</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" alt="Corporate Workplace" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Brand Integration</h2>
            <p className={styles.serviceDesc}>
              We translate your corporate identity into architectural language. Our comprehensive workplace designing encompasses custom finishes, optimized lighting, and spatial zoning that elevates employee engagement and client perception.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Brand Architecture</span>
          <h2 className={styles.approachText}>
            Your physical space is the most visceral expression of your corporate identity. We meticulously weave your brand DNA into every architectural detail.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=600" alt="Brand mapping" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Spatial Zoning</h3>
          <p className={styles.featureDesc}>Intelligent floor mapping that naturally guides workflow, separating high-energy collaborative zones from hushed, focused productivity quarters.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&q=80&w=600" alt="Materiality" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Corporate Materiality</h3>
          <p className={styles.featureDesc}>Selecting premium finishes, sustainable materials, and bespoke wallcoverings that subliminally communicate your organization's core values.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=600" alt="Atmospheric Lighting" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Atmospheric Lighting</h3>
          <p className={styles.featureDesc}>Architectural lighting design that reduces fatigue, highlights key brand assets, and dramatically shifts the mood from functional to highly experiential.</p>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Build your brand's physical home.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Start the Design Process
        </Link>
      </section>
    </>
  );
}
