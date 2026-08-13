import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.watermark}>AAYAM</div>
      
      <div className={styles.ctaContainer}>
        <h2 className={styles.ctaText}>Ready to redefine your space?</h2>
        <Link href="/contact" className={styles.ctaButton}>
          Start Project
          <span className={styles.ctaArrow}>→</span>
        </Link>
      </div>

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
          <div className={styles.colTitle}>Solutions</div>
          <Link href="/solutions/corporate" className={styles.link}>Corporate</Link>
          <Link href="/solutions/residential" className={styles.link}>Residential</Link>
          <Link href="/solutions/studio" className={styles.link}>Studio</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Products</div>
          <Link href="/products/wallpapers" className={styles.link}>Wallpapers</Link>
          <Link href="/products/glassfilms" className={styles.link}>Glass Films</Link>
          <Link href="/products/window-blinds" className={styles.link}>Window Blinds</Link>
          <Link href="/products/acoustic-boards" className={styles.link}>Acoustic Boards</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Company</div>
          <Link href="/about" className={styles.link}>About</Link>
          <Link href="/services" className={styles.link}>Services</Link>
          <Link href="/portfolio" className={styles.link}>Portfolio</Link>
          <Link href="/process" className={styles.link}>Our Process</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
        </div>

        <div className={styles.col}>
          <div className={styles.colTitle}>Get In Touch</div>
          <a href="mailto:teams@aayaminterio.com" className={styles.link}>teams@aayaminterio.com</a>
          <a href="tel:+918104544368" className={styles.link}>+91 810 4544 368</a>
          
          <div className={styles.addressBlock}>
            Mumbai Headquarters<br />
            14th Floor, Skyline Tower<br />
            Bandra Kurla Complex<br />
            Mumbai 400051
          </div>
        </div>
      </div>

      <div className={styles.lower}>
        <span className={styles.copy}>
          &copy; {new Date().getFullYear()} AAYAM INTERIO. All rights reserved.
        </span>
        <div className={styles.legalLinks}>
          <Link href="/privacy" className={styles.legalLink}>Privacy Policy</Link>
          <Link href="/terms" className={styles.legalLink}>Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
