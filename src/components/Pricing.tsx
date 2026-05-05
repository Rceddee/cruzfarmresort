'use client';
import Link from 'next/link';
import { Sun, Moon, Check, ArrowRight } from 'lucide-react';
import styles from './Pricing.module.css';

const dayTourInclusions = [
  'Use of Adult Pool & Kiddie Pool',
  'Use of Pavilion & Kubo',
  'Use of Gazebo',
  'Free Videoke',
  'Kitchen Area with Griller & Gas',
  'Tables, Chairs & Benches',
  'Clean Toilet & Bath',
  'Spacious Parking Area',
];

const overnightInclusions = [
  'Everything in Day Tour',
  'Air-Conditioned Room (1 night)',
  'Free Bonfire',
  'Exclusive resort use',
  'Check-in after 2:00 PM',
  'Check-out by 10:00 AM next day',
];

export default function Pricing() {
  return (
    <section className={styles.section} id="rates">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.tag}>Rates & Inclusions</span>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle">
            Our rates are available upon request. Contact us to get the latest pricing
            based on your group size and preferred date.
          </p>
        </div>

        <div className={styles.cards}>
          {/* Day Tour */}
          <div className={styles.card} id="pricing-day-tour">
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap} data-type="day">
                <Sun size={28} />
              </div>
              <div>
                <h3 className={styles.planName}>Day Tour</h3>
                <p className={styles.planSub}>6 AM – 6 PM · Up to 12 hours</p>
              </div>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>Starting at</span>
              <span className={styles.price}>TBA</span>
              <span className={styles.priceSub}>Contact us for rates</span>
            </div>
            <ul className={styles.list}>
              {dayTourInclusions.map((item, i) => (
                <li key={i} className={styles.listItem}>
                  <Check size={16} className={styles.check} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/booking" className={styles.cta} id="pricing-day-book-btn">
              Book Day Tour <ArrowRight size={16} />
            </Link>
          </div>

          {/* Overnight */}
          <div className={`${styles.card} ${styles.featured}`} id="pricing-overnight">
            <div className={styles.bestValue}>Most Popular</div>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap} data-type="night">
                <Moon size={28} />
              </div>
              <div>
                <h3 className={styles.planName}>Overnight Stay</h3>
                <p className={styles.planSub}>2 PM – 10 AM · 20 hours</p>
              </div>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>Starting at</span>
              <span className={styles.price}>TBA</span>
              <span className={styles.priceSub}>Contact us for rates</span>
            </div>
            <ul className={styles.list}>
              {overnightInclusions.map((item, i) => (
                <li key={i} className={styles.listItem}>
                  <Check size={16} className={styles.check} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/booking" className={`${styles.cta} ${styles.ctaFeatured}`} id="pricing-overnight-book-btn">
              Book Overnight <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className={styles.note}>
          <p>
            📞 For exact rates and availability, reach us on{' '}
            <a href="https://www.facebook.com/CruzFarmPrivateResort" target="_blank" rel="noopener noreferrer">
              Facebook
            </a>{' '}
            or{' '}
            <a href="https://m.me/CruzFarmPrivateResort" target="_blank" rel="noopener noreferrer">
              Messenger
            </a>
            . Rates may vary by group size and season.
          </p>
        </div>
      </div>
    </section>
  );
}
