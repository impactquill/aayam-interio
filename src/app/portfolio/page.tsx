import styles from "./portfolio.module.css";

export const metadata = {
  title: "Portfolio | AAYAM INTERIO",
  description: "Explore our selected interior design projects — residential, corporate, and hospitality spaces crafted with care.",
};

const projects = [
  { name: "Global Financial HQ", category: "Corporate", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000", size: "tall" },
  { name: "Aria Glass Pavillion", category: "Architectural Glass", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800", size: "normal" },
  { name: "The Olive Suite", category: "Hospitality", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", size: "normal" },
  { name: "Apex Executive Suites", category: "Corporate", image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=800", size: "normal" },
  { name: "Bespoke Wallcoverings", category: "Materiality", image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&q=80&w=800", size: "normal" },
  { name: "Lumina Tech Campus", category: "Corporate", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1000", size: "tall" },
  { name: "Rosewood Penthouse", category: "Residential", image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800", size: "normal" },
  { name: "Canvas Co-working", category: "Commercial", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800", size: "normal" },
];

export default function PortfolioPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000"
          alt="Corporate interior portfolio"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Our Work
          </span>
          <h1 className={styles.heroTitle}>
            Selected
            <br />
            <span className={styles.italic}>projects</span>
          </h1>
        </div>
      </section>

      <section className={styles.gallery}>
        <div className={styles.masonryGrid}>
          {projects.map((p) => (
            <div
              key={p.name}
              className={`${styles.gridItem} ${p.size === "tall" ? styles.gridItemTall : ""}`}
            >
              <img src={p.image} alt={p.name} className={styles.gridImage} />
              <div className={styles.gridOverlay} />
              <div className={styles.gridInfo}>
                <span className={styles.gridCat}>{p.category}</span>
                <span className={styles.gridName}>{p.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
