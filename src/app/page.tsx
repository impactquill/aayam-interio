import Hero from "@/components/home/Hero";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Brief intro teaser */}
      <section className={styles.intro}>
        <div className={styles.introInner}>
          <div className={styles.introLabel}>
            <span className={styles.labelLine} />
            Excellence in Interior Architecture
          </div>
          <h2 className={styles.introTitle}>
            We orchestrate environments of
            <br />
            unparalleled <span className={styles.italic}>grandeur</span>.
          </h2>
          <p className={styles.introText}>
            As a distinguished interior architecture firm, Aayam Interio delivers
            bespoke luxury and uncompromising quality for the world&apos;s most
            discerning clients.
          </p>
          <Link href="/services" className={styles.introLink}>
            Explore Our Disciplines →
          </Link>
        </div>
      </section>

      {/* Featured projects strip */}
      <section className={styles.featured}>
        <div className={styles.featuredGrid}>
          <div className={styles.featuredItem}>
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800"
              alt="Modern living space"
              className={styles.featuredImage}
            />
            <div className={styles.featuredOverlay} />
            <div className={styles.featuredInfo}>
              <span className={styles.featuredCat}>Residential</span>
              <span className={styles.featuredName}>The Walnut Residence</span>
            </div>
          </div>
          <div className={styles.featuredItem}>
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
              alt="Corporate office"
              className={styles.featuredImage}
            />
            <div className={styles.featuredOverlay} />
            <div className={styles.featuredInfo}>
              <span className={styles.featuredCat}>Corporate</span>
              <span className={styles.featuredName}>Nexus Tech HQ</span>
            </div>
          </div>
          <div className={styles.featuredItem}>
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
              alt="Glass architecture"
              className={styles.featuredImage}
            />
            <div className={styles.featuredOverlay} />
            <div className={styles.featuredInfo}>
              <span className={styles.featuredCat}>Architectural</span>
              <span className={styles.featuredName}>Glass & Films</span>
            </div>
          </div>
        </div>
        <div className={styles.featuredFooter}>
          <Link href="/portfolio" className={styles.viewAll}>
            View All Projects →
          </Link>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000"
          alt="Corporate architecture"
          className={styles.ctaBg}
        />
        <div className={styles.ctaOverlay} />
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Commission Your Legacy</h2>
          <p className={styles.ctaSubtitle}>
            Partner with our elite design consortium to realize a vision of extraordinary refinement.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
