import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Intelligent Meeting Rooms | Corporate Solutions | AAYAM INTERIO",
  description: "Boardrooms that blend sophisticated aesthetics with seamless technology integration, featuring concealed wiring and custom executive tables.",
};

export default function MeetingRoomsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=2000"
          alt="Intelligent Meeting Rooms"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Corporate Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Intelligent
            <br />
            <span className={styles.italic}>Meeting Rooms</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800" alt="Executive Table" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Executive Control</h2>
            <p className={styles.serviceDesc}>
              We engineer spaces with concealed wiring, custom executive tables, and integrated presentation systems that command attention and drive decisive action in the modern corporate sphere.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>The Executive Standard</span>
          <h2 className={styles.approachText}>
            Where critical decisions are made, the environment must project absolute authority, clarity, and uncompromising sophistication.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=600" alt="Tech integration" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Seamless Technology</h3>
          <p className={styles.featureDesc}>Concealed wiring and integrated interactive displays ensure technology serves the meeting without interrupting the architectural purity of the room.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" alt="Bespoke furniture" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Bespoke Furnishings</h3>
          <p className={styles.featureDesc}>Custom-crafted executive tables and ergonomic seating tailored specifically to the dimensions and acoustic properties of your space.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Acoustic control" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Acoustic Privacy</h3>
          <p className={styles.featureDesc}>Engineered sound isolation and acoustic paneling guarantee absolute confidentiality for your most sensitive corporate discussions.</p>
        </div>
      </section>

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Upgrade your boardrooms.</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Consult an Architect
        </Link>
      </section>
    </>
  );
}
