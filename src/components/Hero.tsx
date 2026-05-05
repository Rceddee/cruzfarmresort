'use client';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.bg}>
        <img src="/img/POOLWITHCHAIRS.jpg" alt="Cruz Farm Resort Pool" className={styles.bgImg} />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <div className={styles.badge}>🌿 Est. 2022 · Private Resort · Angat, Bulacan</div>
        <h1 className={styles.title}>
          Your Perfect <br />
          <em>Escape Awaits</em>
        </h1>
        <p className={styles.desc}>
          Unwind at Cruz&apos;s Farm Private Resort — a peaceful sanctuary surrounded by lush rice fields,
          featuring a pristine pool, cozy pavilion, and authentic Filipino hospitality.
        </p>
        <div className={styles.actions}>
          <Link href="/booking" className="btn-primary" id="hero-book-btn">
            Book Your Stay
          </Link>
          <a href="#about" className="btn-secondary" id="hero-explore-btn">
            Explore Resort
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>2</span>
            <span className={styles.statLabel}>Pools</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>12+</span>
            <span className={styles.statLabel}>Amenities</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLabel}>Private</span>
          </div>
        </div>
      </div>

      <a href="#about" className={styles.scroll} aria-label="Scroll down">
        <ChevronDown size={24} />
      </a>
    </section>
  );
}
