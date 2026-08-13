import styles from "./about.module.css";

export const metadata = {
  title: "About | AAYAM INTERIO",
  description: "Learn about Aayam Interio — 12+ years of crafting premium interior spaces through thoughtful design, natural materials, and turnkey execution.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
          alt="Interior workspace"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            The Institution
          </span>
          <h1 className={styles.heroTitle}>
            A Legacy of
            <br />
            <span className={styles.italic}>Architectural Excellence</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.storyGrid}>
          <div className={styles.storyImageWrap}>
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=900"
              alt="Warm interior with wood tones"
              className={styles.storyImage}
            />
          </div>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>
              Our <span className={styles.italic}>Heritage</span>
            </h2>
            <p className={styles.text}>
              Aayam Interio stands as a premier design institution. Established over
              a decade ago, our consortium of architects and master artisans has
              continually redefined luxury living and corporate grandeur on a global scale.
            </p>
            <p className={styles.text}>
              &quot;Aayam&quot; means dimension. It reflects our philosophy that true architectural
              excellence is multi-layered — it demands not only visual perfection, but an
              enduring presence. We curate rare global materials, execute with masterful
              precision, and architect spaces that command respect.
            </p>
            <p className={styles.text}>
              From landmark corporate headquarters to exclusive private estates, we deliver
              turnkey architectural interiors that epitomize sophistication, enduring
              quality, and absolute prestige.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statNum}>150+</span>
            <span className={styles.statLabel}>Projects Delivered</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>12</span>
            <span className={styles.statLabel}>Years of Craft</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>40+</span>
            <span className={styles.statLabel}>In-house Artisans</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>8</span>
            <span className={styles.statLabel}>Global Locations</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className={styles.valuesInner}>
          <span className={styles.label} style={{ justifyContent: "center" }}>
            <span className={styles.labelLine} />
            The Aayam Standard
          </span>
          <h2 className={styles.sectionTitle} style={{ textAlign: "center", marginTop: "16px", marginBottom: "64px" }}>
            Uncompromising <span className={styles.italic}>Principles</span>
          </h2>
          <div className={styles.valuesGrid}>
            {[
              { title: "Sartorial Materiality", desc: "We source only the finest global materials. Rare woods, imported stone, and exquisite textiles — curated for the elite." },
              { title: "Architectural Precision", desc: "Every element is meticulously engineered. We accept nothing less than absolute perfection in both form and execution." },
              { title: "White-Glove Execution", desc: "Our dedicated project management teams provide a seamless, concierge-level experience from conception to final handover." },
            ].map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
