import Link from "next/link";
import styles from "../../services/services.module.css";

export const metadata = {
  title: "Residential Solutions | AAYAM INTERIO",
  description: "Bespoke luxury residential interior architecture and execution.",
};

const solutions = [
  {
    name: "Bespoke Luxury",
    id: "bespoke-luxury",
    desc: "Complete architectural interior curation for grand estates. We orchestrate expansive spaces with cohesive material narratives, ensuring every wing and gallery feels intimately connected to your legacy.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Wall Creativity",
    id: "wall-creativity",
    desc: "From architectural wall cladding to opulent imported wallpapers, our wall creativity transforms generic surfaces into breathtaking canvases that define the character of your private quarters.",
    image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Wooden Flooring",
    id: "wooden-flooring",
    desc: "Master-crafted bespoke cabinetry, architectural wall cladding, and custom wooden flooring. We utilize premium global hardwoods to infuse unparalleled grandeur and warmth into your home.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800",
  },
];

export default function ResidentialSolutionsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
          alt="Residential Luxury"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Residential Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Bespoke
            <br />
            <span className={styles.italic}>Luxury</span>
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
              <Link href={`/solutions/residential/${s.id}`} className={styles.serviceLink}>
                Explore Solution
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
