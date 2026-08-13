"use client";

import React, { useState, useEffect } from "react";
import styles from "./Hero.module.css";

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000",
    alt: "Luxury living room with warm wood paneling and designer furniture",
  },
  {
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000",
    alt: "Corporate office architecture",
  },
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000",
    alt: "Large architectural space",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero} id="hero">
      {SLIDES.map((slide, index) => (
        <img
          key={index}
          src={slide.image}
          alt={slide.alt}
          className={`${styles.bgImage} ${currentSlide === index ? styles.activeSlide : styles.inactiveSlide}`}
        />
      ))}
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Architecture &middot; Interiors &middot; Turnkey
        </div>

        <h1 className={styles.title}>
          Where Materials
          <br />
          Meet <span className={styles.titleAccent}>Meaning</span>
        </h1>

        <p className={styles.subtitle}>
          We craft spaces that balance warmth with sophistication — 
          through wood, texture, light, and intentional design.
        </p>

        <div className={styles.actions}>
          <button className={styles.btnPrimary}>View Our Work</button>
          <button className={styles.btnOutline}>Start a Project</button>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
