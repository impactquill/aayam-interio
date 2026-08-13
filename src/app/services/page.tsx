import Link from "next/link";
import styles from "./services.module.css";

export const metadata = {
  title: "Services | AAYAM INTERIO",
  description: "Wall curation, custom woodwork, curtains & drapes, color consultation, lighting design, and full turnkey interior execution.",
};

const services = [
  {
    name: "Surfaces & Material Curation",
    desc: "From architectural glass partitions and privacy films to bespoke wallpaper, wooden paneling, and automated blinds — we curate diverse material layers that add depth, texture, and refined utility to every room.",
    image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Custom Woodwork",
    desc: "Master-crafted bespoke cabinetry, architectural wall cladding, and custom furnishings — engineered by our elite network of artisans. We utilize premium global hardwoods including rich walnut, rare teak, and aged oak to infuse unparalleled grandeur into every space.",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Drapery & Soft Furnishings",
    desc: "Haute couture for your interiors. From imported silk sheers to opulent velvet drapes, our bespoke window styling masterfully sculpts natural light while elevating the architectural presence of the room.",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Chromatic Architecture",
    desc: "Curated chromatic palettes designed to evoke prestige and complement high-end materiality. We orchestrate complex tonal harmonies that respond to architectural lighting, texture, and spatial flow to create distinguished environments.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Lighting Design",
    desc: "Ambient, task, and accent lighting layered with precision. Great lighting transforms architecture — we design schemes that highlight materials, create depth, and set the mood.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Elite Turnkey Execution",
    desc: "A seamless, white-glove delivery model from conceptualization to final handover. Our esteemed project directors, engineers, and master artisans operate with exacting precision to uphold uncompromising quality standards on global timelines.",
    image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=800",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=2000"
          alt="Interior craftsmanship"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Our Disciplines
          </span>
          <h1 className={styles.heroTitle}>
            Architectural Excellence &
            <br />
            <span className={styles.italic}>Materiality</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        {services.map((s, i) => (
          <div
            key={s.name}
            className={`${styles.serviceRow} ${i % 2 !== 0 ? styles.serviceRowReverse : ""}`}
          >
            <div className={styles.serviceImageWrap}>
              <img src={s.image} alt={s.name} className={styles.serviceImage} />
            </div>
            <div className={styles.serviceContent}>
              <span className={styles.serviceNum}>0{i + 1}</span>
              <h2 className={styles.serviceName}>{s.name}</h2>
              <p className={styles.serviceDesc}>{s.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Our Philosophy</span>
          <h2 className={styles.approachText}>
            We don't just decorate spaces; we architect environments that elevate the human experience through unparalleled materiality and dimensional design.
          </h2>
        </div>
      </section>

      <section className={styles.closingSection}>
        <div 
          className={styles.closingParallax} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&q=80&w=2000')" }} 
        />
        <div className={styles.closingGlass}>
          <h2 className={styles.bottomCtaTitle}>Ready to sculpt your space?</h2>
          <p className={styles.bottomCtaSubtitle}>Experience uncompromising luxury and true dimensional design.</p>
          <Link href="/contact" className={styles.ctaButton}>
            Commission a Project
          </Link>
        </div>
      </section>
    </>
  );
}
