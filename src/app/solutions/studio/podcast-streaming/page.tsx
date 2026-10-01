import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Podcast & Streaming | Studio Solutions | AAYAM INTERIO",
  description: "State-of-the-art acoustic curation and architectural design for digital creators and broadcasters.",
};

export default function PodcastStreamingPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=2000"
          alt="Podcast and Streaming Studios"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Studio Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Podcast &
            <br />
            <span className={styles.italic}>Streaming</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=800" alt="Podcast Microphone" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Digital Broadcasts</h2>
            <p className={styles.serviceDesc}>
              State-of-the-art acoustic curation for digital creators and corporate broadcasting. We integrate bespoke sound-absorbing paneling and architect zero-latency environments for pure audio fidelity.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Uncompromised Fidelity</span>
          <h2 className={styles.approachText}>
            Aesthetic design must never compromise audio purity. We architect studio environments where world-class acoustics meet visually stunning broadcast backdrops.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=600" alt="Acoustic Curving" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Acoustic Geometry</h3>
          <p className={styles.featureDesc}>Utilizing non-parallel walls, custom diffusers, and bass traps integrated seamlessly into the architectural design to eliminate standing waves.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600" alt="Broadcast Lighting" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Broadcast Lighting</h3>
          <p className={styles.featureDesc}>Calibrated, flicker-free LED arrays designed specifically for camera sensors, ensuring your talent looks exceptional on every stream.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Zero Latency" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Zero-Latency Infrastructure</h3>
          <p className={styles.featureDesc}>Concealed, high-bandwidth cable management systems that keep the visual space pristine while delivering flawless technical performance.</p>
        </div>
      </section>

      <section className={styles.closingSection}>
        <div 
          className={styles.closingParallax} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=2000')" }} 
        />
        <div className={styles.closingGlass}>
          <h2 className={styles.bottomCtaTitle}>Build Your Broadcast Studio</h2>
          <p className={styles.bottomCtaSubtitle}>Consult our specialized studio architects to build a broadcast-ready sanctuary.</p>
          <Link href="/contact" className={styles.ctaButton}>
            Get Started
          </Link>
        </div>
      </section>
    </>
  );
}
