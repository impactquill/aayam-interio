import Link from "next/link";
import styles from "../products.module.css";

export const metadata = {
  title: "Acoustic Boards | Products | AAYAM INTERIO",
  description: "Architectural acoustic panels and sound-absorbing boards for podcast studios, executive offices, and luxury home theaters.",
};

export default function AcousticBoardsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=2000"
          alt="Acoustic Boards"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Exclusive Products
          </span>
          <h1 className={styles.heroTitle}>
            Acoustic
            <br />
            <span className={styles.italic}>Boards</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800" alt="Acoustic Panels" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Sonic Purity</h2>
            <p className={styles.serviceDesc}>
              A beautiful room is ruined by poor acoustics. Our engineered acoustic boards absorb reverberation, eliminate echoes, and provide flawless sound isolation—all while looking like high-end architectural art installations.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Invisible Engineering</span>
          <h2 className={styles.approachText}>
            We refuse to compromise aesthetics for audio quality. Our acoustic panels are designed to seamlessly blend into your architecture, wrapping high-density absorption in premium textiles and woods.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=600" alt="Fabric Wrapped Panels" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Fabric-Wrapped Panels</h3>
          <p className={styles.featureDesc}>High-NRC rated fiberglass cores meticulously wrapped in acoustically transparent luxury fabrics for boardrooms and home theaters.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&q=80&w=600" alt="Slatted Wood Acoustics" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Slatted Wood Acoustics</h3>
          <p className={styles.featureDesc}>Elegant timber battens backed with specialized felt, combining acoustic diffusion and absorption with a striking, modern aesthetic.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=600" alt="Ceiling Baffles" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Suspended Baffles</h3>
          <p className={styles.featureDesc}>Architectural ceiling clouds and vertical baffles that dramatically reduce noise levels in open-plan corporate workspaces and high-ceiling lobbies.</p>
        </div>
      </section>

    </>
  );
}
