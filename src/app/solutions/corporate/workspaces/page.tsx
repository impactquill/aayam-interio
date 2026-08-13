import Link from "next/link";
import styles from "../../../services/services.module.css";

export const metadata = {
  title: "Collaborative Workspaces | Corporate Solutions | AAYAM INTERIO",
  description: "Dynamic open-plan zones using architectural glass and privacy films for agile corporate ideation.",
};

export default function CollaborativeWorkspacesPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
          alt="Collaborative Corporate Workspace"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Corporate Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Collaborative
            <br />
            <span className={styles.italic}>Workspaces</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" alt="Architectural Glass Workspace" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Agile Ideation</h2>
            <p className={styles.serviceDesc}>
              Dynamic open-plan zones designed for spontaneous ideation. We utilize architectural glass, intelligent privacy films, and ergonomic furnishings to create fluid spaces that adapt to modern corporate agility.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Fluid Agility</span>
          <h2 className={styles.approachText}>
            Static cubicles restrict dynamic thought. We design open-plan zones that adapt instantly to spontaneous ideation and agile team collaboration.
          </h2>
        </div>
      </section>

      <img 
        src="https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=2000" 
        alt="Open plan workspace" 
        className={styles.fullWidthImage} 
      />

      <section className={styles.bottomCta}>
        <h2 className={styles.bottomCtaTitle}>Ready to inspire your team?</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Design Your Workspace
        </Link>
      </section>
    </>
  );
}
