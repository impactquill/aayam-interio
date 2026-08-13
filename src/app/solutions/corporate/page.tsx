import Link from "next/link";
import styles from "../../services/services.module.css";

export const metadata = {
  title: "Corporate Solutions | AAYAM INTERIO",
  description: "Bespoke corporate interior architecture and turnkey execution for grand organizational spaces.",
};

const solutions = [
  {
    name: "Intelligent Meeting Rooms",
    id: "meeting-rooms",
    desc: "Boardrooms that blend sophisticated aesthetics with seamless technology integration. We engineer spaces with concealed wiring, custom executive tables, and integrated presentation systems that command attention.",
    image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Collaborative Workspaces",
    id: "workspaces",
    desc: "Dynamic open-plan zones designed for spontaneous ideation. We utilize architectural glass, intelligent privacy films, and ergonomic furnishings to create fluid spaces that adapt to modern corporate agility.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Workplace Designing",
    id: "workplace-designing",
    desc: "We translate your corporate identity into architectural language. Our comprehensive workplace designing encompasses custom finishes, optimized lighting, and spatial zoning that elevates employee engagement and client perception.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800",
  }
];

export default function CorporateSolutionsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=2000"
          alt="Corporate Architecture"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Corporate Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Architectural
            <br />
            <span className={styles.italic}>Grandeur</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        {solutions.map((s, i) => (
          <div
            key={s.name}
            id={s.id}
            className={`${styles.serviceRow} ${i % 2 !== 0 ? styles.serviceRowReverse : ""}`}
          >
            <div className={styles.serviceImageWrap}>
              <img src={s.image} alt={s.name} className={styles.serviceImage} />
            </div>
            <div className={styles.serviceContent}>
              <span className={styles.serviceNum}>0{i + 1}</span>
              <h2 className={styles.serviceName}>{s.name}</h2>
              <p className={styles.serviceDesc}>{s.desc}</p>
              <Link href={`/solutions/corporate/${s.id}`} className={styles.serviceLink}>
                Explore Solution
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
