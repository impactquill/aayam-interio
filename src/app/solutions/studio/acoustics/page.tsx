import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Acoustics | Studio Solutions | AAYAM INTERIO",
  description: "Architectural acoustic interventions, designing premium environments for ultimate sound isolation and aesthetics.",
};

export default function AcousticsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=2000"
          alt="Acoustic Architectural Interventions"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Studio Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Architectural
            <br />
            <span className={styles.italic}>Acoustics</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800" alt="Acoustic Foam and Paneling" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Sound Isolation</h2>
            <p className={styles.serviceDesc}>
              Rigorous sound testing and architectural acoustic interventions. We design premium environments where pristine sound isolation meets high-end aesthetics, perfect for recording artists, high-fidelity listening rooms, and executive privacy.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Absolute Silence</span>
          <h2 className={styles.approachText}>
            True luxury is the absence of unwanted noise. We design architectural interventions that isolate sound completely without compromising the visual grandeur of the space.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600" alt="Sound Testing" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Rigorous Testing</h3>
          <p className={styles.featureDesc}>Utilizing advanced acoustic modeling and on-site frequency testing to identify and eliminate structural noise leaks and reverberation nodes.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600" alt="Acoustic Paneling" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Architectural Paneling</h3>
          <p className={styles.featureDesc}>Bespoke wood and fabric panels engineered to absorb specific frequencies while looking like high-end art installations.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=600" alt="Room within Room" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Room-in-Room Isolation</h3>
          <p className={styles.featureDesc}>For the most demanding executive spaces or recording environments, we build decoupled floating structures that guarantee absolute silence.</p>
        </div>
      </section>

      <section className={styles.closingSection}>
        <div 
          className={styles.closingParallax} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=2000')" }} 
        />
        <div className={styles.closingGlass}>
          <h2 className={styles.bottomCtaTitle}>Ready to engineer superior acoustics?</h2>
          <p className={styles.bottomCtaSubtitle}>Let our acoustic architects assess your space and acoustic specifications.</p>
          <Link href="/contact" className={styles.ctaButton}>
            Schedule an Acoustic Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
