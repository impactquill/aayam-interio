"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidRoutes = ["/terms", "/privacy", "/contact"];
  const forceSolid = solidRoutes.includes(pathname);
  const isSolid = forceSolid || scrolled;
  const mode = isSolid ? "Dark" : "Light";

  return (
    <header
      className={`${styles.header} ${isSolid ? styles.solid : styles.transparent}`}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.logoLink}>
          <span className={styles.logoWrap}>
            <span className={`${styles.logoAayam} ${styles[`logoAayam${mode}`]}`}>
              AAYAM
            </span>{" "}
            <span className={`${styles.logoInterio} ${styles[`logoInterio${mode}`]}`}>
              INTERIO
            </span>
          </span>
          <span className={`${styles.tagline} ${styles[`tagline${mode}`]}`}>
            Designing Dimensions
          </span>
        </Link>

        <nav className={styles.nav}>
          {[
            { label: "About", href: "/about" },
            { label: "Solutions", id: "solutions", href: "#", isDropdown: true },
            { label: "Products", id: "products", href: "#", isDropdown: true },
            { label: "Services", href: "/services" },
          ].map((item) => {
            if (item.isDropdown && item.id === "solutions") {
              return (
                <div key={item.label} className={styles.dropdownWrap}>
                  <button className={`${styles.navLink} ${styles[`navLink${mode}`]}`}>
                    {item.label}
                  </button>
                  <div className={styles.dropdownMenu}>
                    <div className={styles.megaCol}>
                      <div className={styles.dropdownSection}>Corporate</div>
                      <Link href="/solutions/corporate/meeting-rooms" className={styles.dropdownLink}>
                        Meeting Rooms
                      </Link>
                      <Link href="/solutions/corporate/workspaces" className={styles.dropdownLink}>
                        Collaborative Workspaces
                      </Link>
                      <Link href="/solutions/corporate/workplace-designing" className={styles.dropdownLink}>
                        Workplace Designing
                      </Link>
                    </div>

                    <div className={styles.megaCol}>
                      <div className={styles.dropdownSection}>Residential</div>
                      <Link href="/solutions/residential/bespoke-luxury" className={styles.dropdownLink}>
                        Bespoke Luxury
                      </Link>
                      <Link href="/solutions/residential/wall-creativity" className={styles.dropdownLink}>
                        Wall Creativity
                      </Link>
                      <Link href="/solutions/residential/wooden-flooring" className={styles.dropdownLink}>
                        Wooden Flooring
                      </Link>
                    </div>

                    <div className={styles.megaCol}>
                      <div className={styles.dropdownSection}>Studio</div>
                      <Link href="/solutions/studio/podcast-streaming" className={styles.dropdownLink}>
                        Podcast & Streaming
                      </Link>
                      <Link href="/solutions/studio/acoustics" className={styles.dropdownLink}>
                        Acoustics
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }
            if (item.isDropdown && item.id === "products") {
              return (
                <div key={item.label} className={styles.dropdownWrap}>
                  <button className={`${styles.navLink} ${styles[`navLink${mode}`]}`}>
                    {item.label}
                  </button>
                  <div className={styles.dropdownMenuSmall}>
                    <div className={styles.megaCol}>
                      <Link href="/products/wallpapers" className={styles.dropdownLink}>
                        Wallpapers
                      </Link>
                      <Link href="/products/glassfilms" className={styles.dropdownLink}>
                        Glass Films
                      </Link>
                      <Link href="/products/window-blinds" className={styles.dropdownLink}>
                        Window Blinds
                      </Link>
                      <Link href="/products/acoustic-boards" className={styles.dropdownLink}>
                        Acoustic Boards
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.navLink} ${styles[`navLink${mode}`]}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/contact" className={`${styles.cta} ${styles[`cta${mode}`]}`}>
          Contact
        </Link>

        <button 
          className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ""}`} 
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`${styles.menuLine} ${styles[`menuLine${mode}`]}`} />
          <span className={`${styles.menuLine} ${styles[`menuLine${mode}`]}`} />
          <span className={`${styles.menuLine} ${styles[`menuLine${mode}`]}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ""}`}>
        <nav className={styles.mobileNav}>
          <Link href="/about" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>About</Link>
          
          <div className={styles.mobileSectionTitle}>Solutions</div>
          <Link href="/solutions/corporate" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Corporate</Link>
          <Link href="/solutions/residential" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Residential</Link>
          <Link href="/solutions/studio" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Studio</Link>
          
          <div className={styles.mobileSectionTitle}>Products</div>
          <Link href="/products/wallpapers" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Wallpapers</Link>
          <Link href="/products/glassfilms" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Glass Films</Link>
          <Link href="/products/window-blinds" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Window Blinds</Link>
          <Link href="/products/acoustic-boards" className={styles.mobileSubLink} onClick={() => setMenuOpen(false)}>Acoustic Boards</Link>

          <Link href="/services" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Services</Link>
          <Link href="/contact" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
