import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Bespoke Luxury | Residential Solutions | AAYAM INTERIO",
  description: "Complete architectural interior curation for grand estates, orchestrating expansive spaces with cohesive material narratives.",
};

export default function BespokeLuxuryPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000"
          alt="Bespoke Luxury Estates"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Residential Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Bespoke
            <br />
            <span className={styles.italic}>Luxury</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800" alt="Luxury Master Suite" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Grand Estates</h2>
            <p className={styles.serviceDesc}>
              Complete architectural interior curation for grand estates. We orchestrate expansive spaces with cohesive material narratives, ensuring every wing and gallery feels intimately connected to your legacy.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Generational Legacy</span>
          <h2 className={styles.approachText}>
            We do not follow trends. We architect timeless, bespoke interiors that serve as the magnificent backdrop for your family's generational legacy.
          </h2>
        </div>
      </section>

      <img 
        src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=2000" 
        alt="Bespoke Luxury Estate" 
        className={styles.fullWidthImage} 
      />

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Curate your private estate.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Request a Consultation
        </Link>
      </section>
    </>
  );
}
