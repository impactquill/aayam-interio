"use client";

import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <>
      <section className={styles.pageHero}>
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2000"
          alt="Contact us"
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.label}>
            <span className={styles.labelLine} />
            Get In Touch
          </span>
          <h1 className={styles.heroTitle}>
            Let&apos;s create
            <br />
            <span className={styles.italic}>together</span>
          </h1>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <h2 className={styles.contactTitle}>
              Start a <span className={styles.italic}>conversation</span>
            </h2>
            <p className={styles.contactText}>
              Whether you have a fully formed vision or just the seed of an
              idea, we&apos;d love to hear from you. Tell us about your space,
              and we&apos;ll tell you what&apos;s possible.
            </p>

            <div className={styles.details}>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Email</span>
                <a href="mailto:teams@aayaminterio.com" className={styles.detailValue}>
                  teams@aayaminterio.com
                </a>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Phone</span>
                <a href="tel:+918104544368" className={styles.detailValue}>
                  +91 810 4544 368
                </a>
              </div>
              <div className={styles.detailGroup}>
                <span className={styles.detailLabel}>Studio</span>
                <span className={styles.detailValue}>
                  BS-716, Galaxy Diamond Plaza,
                  <br />
                  Sector 4, Greater Noida- 201016
                </span>
              </div>

            </div>
          </div>

          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.formRow}>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Name</label>
                <input type="text" className={styles.input} placeholder="Your full name" />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Email</label>
                <input type="email" className={styles.input} placeholder="your@email.com" />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Phone</label>
              <input type="tel" className={styles.input} placeholder="+91 00000 00000" />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Project Type</label>
              <select className={styles.input}>
                <option value="">Select one</option>
                <option>Residential Interior</option>
                <option>Corporate / Office</option>
                <option>Commercial / Hospitality</option>
                <option>Renovation</option>
                <option>Consultation Only</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Tell us about your project</label>
              <textarea className={styles.textarea} rows={5} placeholder="Describe your space, ideas, and goals..." />
            </div>
            <button type="submit" className={styles.submitBtn}>
              Send Enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
