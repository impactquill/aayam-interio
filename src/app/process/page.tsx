import styles from "./process.module.css";

export const metadata = {
  title: "Process | AAYAM INTERIO",
  description: "Our four-step design process — from discovery to execution, every project is guided by intent and precision.",
};

const steps = [
  {
    num: "01",
    title: "Architectural Discovery",
    desc: "We conduct comprehensive site analysis and engage in deep consultation to understand the structural and aesthetic aspirations of your estate or corporate headquarters. Every grand vision begins with meticulous discovery.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600",
  },
  {
    num: "02",
    title: "Conceptual Masterplan",
    desc: "We present bespoke material palettes, spatial layouts, and sophisticated mood curation. This phase translates your legacy into a tangible architectural narrative, exploring elite textures, lighting, and forms.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600",
  },
  {
    num: "03",
    title: "Design Engineering",
    desc: "Our consortium produces exacting architectural drawings, photorealistic 3D visualisations, and rigorous technical specifications. Every custom joint, imported finish, and bespoke fixture is engineered to perfection.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600",
  },
  {
    num: "04",
    title: "Elite Execution",
    desc: "Our master artisans and project directors bring the blueprint to life with uncompromising precision. We provide a seamless, white-glove project management experience, delivering the finished masterpiece on global timelines.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600",
  },
];

export default function ProcessPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=2000"
          alt="Design process"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            The Aayam Methodology
          </span>
          <h1 className={styles.heroTitle}>
            A Legacy of
            <br />
            <span className={styles.italic}>Precision</span>
          </h1>
        </div>
      </section>

      <section className={styles.steps}>
        {steps.map((s, i) => (
          <div
            key={s.num}
            className={`${styles.stepRow} ${i % 2 !== 0 ? styles.stepRowReverse : ""}`}
          >
            <div className={styles.stepImageWrap}>
              <img src={s.image} alt={s.title} className={styles.stepImage} />
            </div>
            <div className={styles.stepContent}>
              <span className={styles.stepNum}>{s.num}</span>
              <h2 className={styles.stepTitle}>{s.title}</h2>
              <p className={styles.stepDesc}>{s.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
