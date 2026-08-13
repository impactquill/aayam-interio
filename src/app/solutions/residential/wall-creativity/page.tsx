import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Wall Creativity | Residential Solutions | AAYAM INTERIO",
  description: "High-end wall curation, featuring custom cladding, premium textiles, and imported wallpapers for bespoke residential living.",
};

export default function WallCreativityPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2000"
          alt="Wall Creativity and Curation"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Residential Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Wall
            <br />
            <span className={styles.italic}>Creativity</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800" alt="Bespoke Wallcoverings" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Material Curation</h2>
            <p className={styles.serviceDesc}>
              We transform generic surfaces into breathtaking canvases. From architectural glass films and custom fluting to opulent imported silk wallpapers, our wall creativity defines the character of your private quarters.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Textural Depth</span>
          <h2 className={styles.approachText}>
            A blank wall is a missed opportunity. We treat every vertical plane as a canvas for profound architectural expression and tactile luxury.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600" alt="Silk Wallpapers" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Imported Wallpapers</h3>
          <p className={styles.featureDesc}>Sourcing hand-painted silk wallpapers and metallic-threaded grasscloths from exclusive European mills to create breathtaking focal points.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&q=80&w=600" alt="Bespoke Fluting" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Architectural Fluting</h3>
          <p className={styles.featureDesc}>Master-crafted wooden and stone fluted paneling that introduces rhythmic shadows and deep dimensionality to otherwise flat surfaces.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&q=80&w=600" alt="Glass Films" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Glass & Privacy Films</h3>
          <p className={styles.featureDesc}>Intelligent architectural glass treatments and custom privacy films that manipulate natural light while maintaining spatial flow.</p>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Elevate your interiors.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Discuss Wall Creativity
        </Link>
      </section>
    </>
  );
}
