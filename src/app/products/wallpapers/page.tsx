import Link from "next/link";
import styles from "../products.module.css";

export const metadata = {
  title: "Premium Wallpapers | Products | AAYAM INTERIO",
  description: "Exclusive imported wallpapers, metallic-threaded grasscloths, and hand-painted silk textiles for residential and corporate interiors.",
};

export default function WallpapersPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Wallpapers"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Exclusive Products
          </span>
          <h1 className={styles.heroTitle}>
            Premium
            <br />
            <span className={styles.italic}>Wallpapers</span>
          </h1>
        </div>
      </section>

      <section className={styles.servicesList}>
        <div className={styles.serviceRow}>
          <div className={styles.serviceImageWrap}>
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800" alt="Material Curation" className={styles.serviceImage} />
          </div>
          <div className={styles.serviceContent}>
            <span className={styles.serviceNum}>01</span>
            <h2 className={styles.serviceName}>Global Sourcing</h2>
            <p className={styles.serviceDesc}>
              We source the most exquisite, hand-crafted wallcoverings from the world's most exclusive mills. From hand-painted botanical silks to heavily textured grasscloths, our wallpaper collection provides the ultimate canvas for your interior.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.approachSection}>
        <div className={styles.approachInner}>
          <span className={styles.approachLabel}>Tactile Luxury</span>
          <h2 className={styles.approachText}>
            A wall should never be flat. Our premium wallpapers introduce profound depth, mesmerizing texture, and acoustic warmth to any space.
          </h2>
        </div>
      </section>

      <section className={styles.featureGrid}>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" alt="Silk & Damask" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Silk & Damask</h3>
          <p className={styles.featureDesc}>Opulent, highly-reflective materials that shift in color and intensity as natural light moves through the room.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&q=80&w=600" alt="Natural Grasscloth" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Natural Grasscloth</h3>
          <p className={styles.featureDesc}>Woven organic fibers, including sisal and jute, backed with metallic foils to create a deeply textured, earthy aesthetic.</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureImageWrap}>
            <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600" alt="Commercial Vinyl" className={styles.featureImage} />
          </div>
          <h3 className={styles.featureTitle}>Commercial Vinyl</h3>
          <p className={styles.featureDesc}>Ultra-durable, Type II commercial wallcoverings that deliver luxury aesthetics while withstanding the rigors of high-traffic corporate environments.</p>
        </div>
      </section>

    </>
  );
}
