import Link from "next/link";
import styles from "../../services/services.module.css";

export const metadata = {
  title: "Studio Solutions | AAYAM INTERIO",
  description: "Specialized spaces for content creation, recording, podcasting, and professional acoustic environments.",
};

const solutions = [
  {
    name: "Podcast & Streaming",
    id: "podcast-streaming",
    desc: "State-of-the-art acoustic curation for digital creators and corporate broadcasting. We integrate bespoke sound-absorbing paneling and architect zero-latency environments for pure audio fidelity.",
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Acoustics",
    id: "acoustics",
    desc: "Rigorous sound testing and architectural acoustic interventions. We design premium environments where sound isolation meets high-end aesthetics, perfect for recording artists and executive privacy.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=800",
  }
];

export default function StudioSolutionsPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&q=80&w=2000"
          alt="Studio Solutions"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Studio Solutions
          </span>
          <h1 className={styles.heroTitle}>
            Specialized
            <br />
            <span className={styles.italic}>Environments</span>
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
              <Link href={`/solutions/studio/${s.id}`} className={styles.serviceLink}>
                Explore Solution
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
