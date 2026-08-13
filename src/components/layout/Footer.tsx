import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.upper}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoAayam}>AAYAM</span>{" "}
            <span className={styles.logoInterio}>INTERIO</span>
          </div>
          <p className={styles.brandText}>
            A premier design institution delivering uncompromising luxury,
            architectural grandeur, and bespoke craftsmanship for an esteemed
            global clientele.
          </p>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Services</div>
          <Link href="/services" className={styles.link}>Surfaces & Curation</Link>
          <Link href="/services" className={styles.link}>Custom Woodwork</Link>
          <Link href="/services" className={styles.link}>Curtains & Drapes</Link>
          <Link href="/services" className={styles.link}>Color Consultation</Link>
          <Link href="/services" className={styles.link}>Turnkey Execution</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Solutions</div>
          <Link href="/solutions/corporate" className={styles.link}>Corporate Architecture</Link>
          <Link href="/solutions/residential" className={styles.link}>Residential Luxury</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Company</div>
          <Link href="/about" className={styles.link}>About Us</Link>
          <Link href="/portfolio" className={styles.link}>Portfolio</Link>
          <Link href="/process" className={styles.link}>Our Process</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Get In Touch</div>
          <a href="mailto:teams@aayaminterio.com" className={styles.link}>teams@aayaminterio.com</a>
          <a href="tel:+918104544368" className={styles.link}>+91 810 4544 368</a>

        </div>
      </div>

      <div className={styles.lower}>
        <span className={styles.copy}>
          &copy; {new Date().getFullYear()} AAYAM INTERIO. All rights reserved.
        </span>
        <span className={styles.copy}>Crafted with intention.</span>
      </div>
    </footer>
  );
}
