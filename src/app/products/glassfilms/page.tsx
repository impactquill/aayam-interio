import Link from "next/link";
import styles from "../products.module.css";

export const metadata = {
  title: "Architectural Glass Films | Products | AAYAM INTERIO",
  description: "Advanced architectural glass films, privacy solutions, and decorative glass treatments for modern corporate and residential environments.",
};

export default function GlassFilmsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&q=80&w=2000"
          alt="Architectural Glass Films"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Exclusive Products
          </span>
          <h1 className={styles.heroTitle}>
            Glass
            <br />
            <span className={styles.italic}>Films</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Glass Treatment" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Light & Privacy</h2>
            <p className={styles.serviceDesc}>
              Glass is the defining element of modern architecture. Our premium films allow you to sculpt natural light, reduce solar heat gain, and create dynamic privacy zones without sacrificing the open, airy feel of your interior.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Dynamic Transparency</span>
          <h2 className={styles.approachText}>
            We blur the line between open collaboration and executive privacy, utilizing cutting-edge film technology that adapts to your spatial needs.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600" alt="Smart Glass Technology" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Switchable Smart Film</h3>
          <p className={styles.featureDesc}>Electrically switchable films that transition from transparent to entirely opaque at the touch of a button, ideal for executive boardrooms.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" alt="Decorative Etching" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Decorative Etching</h3>
          <p className={styles.featureDesc}>Bespoke frosted and etched patterns that subtly integrate your corporate branding or artistic motifs into glass partitions.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=600" alt="Solar Control" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Solar Control</h3>
          <p className={styles.featureDesc}>Advanced nano-ceramic films that reject up to 99% of UV rays and significantly reduce ambient heat, protecting your luxury furnishings.</p>
        </div>
      </section>
    </>
  );
}
