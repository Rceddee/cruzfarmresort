'use client';
import styles from './About.module.css';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const highlights = [
  'Exclusive private resort — just for your group',
  'Breathtaking rice field views from the Gazebo',
  'Perfect for family reunions, barkadas & events',
  'Free Bonfire for overnight guests',
  'Established in 2022 with a passion for hospitality',
];

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={`container ${styles.inner}`}>
        <ScrollReveal direction="left">
          <div className={styles.imgSide}>
            <div className={styles.imgMain}>
              <img src="/img/Gazebo.jpg" alt="Gazebo view of Cruz Farm Resort" className={styles.mainImg} />
            </div>
            <div className={styles.imgAccent}>
              <img src="/img/Kiddie Pool.jpg" alt="Kiddie pool at Cruz Farm Resort" className={styles.accentImg} />
            </div>
            <div className={styles.floatBadge}>
              <span className={styles.floatBadgeNum}>Est.</span>
              <span className={styles.floatBadgeYear}>2022</span>
              <span className={styles.floatBadgeSub}>Angat, Bulacan</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={150}>
          <div className={styles.textSide}>
            <span className={styles.tag}>Our Story</span>
            <h2 className={styles.title}>A Private Paradise in Bulacan</h2>
            <p className={styles.desc}>
              Nestled in the heart of Libis na Malaki, Angat, Bulacan, Cruz&apos;s Farm Private Resort
              was born out of a love for nature and community. Since 2022, we&apos;ve been welcoming
              families and friends to enjoy a refreshing escape from the city — surrounded by
              stunning rice fields and warm Filipino hospitality.
            </p>
            <ul className={styles.list}>
              {highlights.map((h, i) => (
                <li key={i} className={styles.listItem}>
                  <CheckCircle size={18} className={styles.checkIcon} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <Link href="/booking" className="btn-primary" id="about-book-btn">
              Reserve Your Date
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
