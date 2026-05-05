'use client';
import { Waves, UtensilsCrossed, Music, Flame, Car, Bath, Wind, TreePine, Sofa, Table2, BookOpen } from 'lucide-react';
import styles from './Amenities.module.css';
import ScrollReveal from './ScrollReveal';

const amenities = [
  { icon: Waves,           label: 'Adult & Kiddie Pool',    desc: 'Refreshing pools for all ages with bamboo-fenced kiddie pool.' },
  { icon: TreePine,        label: 'Pavilion & Gazebo',      desc: 'Spacious covered areas perfect for group gatherings and dining.' },
  { icon: UtensilsCrossed, label: 'Kitchen Area',           desc: 'Fully equipped with griller, stove & gas. Bring your own ingredients!' },
  { icon: Music,           label: 'Free Videoke',           desc: 'Sing your heart out with our complimentary videoke setup.' },
  { icon: Flame,           label: 'Free Bon Fire',          desc: 'Exclusive bonfire experience for overnight guests under the stars.' },
  { icon: Wind,            label: 'Air-Conditioned Room',   desc: 'Cool, comfortable AC room for overnight stays.' },
  { icon: Car,             label: 'Spacious Parking',       desc: 'Safe and spacious parking area for all guests.' },
  { icon: Bath,            label: 'Clean Toilet & Bath',    desc: 'Well-maintained comfort rooms with shower facilities.' },
  { icon: Sofa,            label: 'Folding Tables & Chairs',desc: 'Plenty of seating arrangements for your entire group.' },
  { icon: Table2,          label: 'Tables & Benches',       desc: 'Additional rustic wooden tables and benches throughout the resort.' },
  { icon: BookOpen,        label: 'Free Use of Kubo',       desc: 'Enjoy our native kubo for a relaxing, shaded rest area.' },
  { icon: TreePine,        label: 'Scenic Rice Fields',     desc: 'Breathtaking panoramic views of lush green rice paddies.' },
];

export default function Amenities() {
  return (
    <section className={styles.section} id="amenities">
      <div className="container">
        <ScrollReveal direction="up">
          <div className={styles.header}>
            <span className={styles.tag}>What We Offer</span>
            <h2 className="section-title">Resort Amenities</h2>
            <p className="section-subtitle">
              Everything you need for a perfect day or overnight stay — all included in your booking.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {amenities.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={i} direction="up" delay={Math.min(i % 4, 3) * 80}>
                <div className={styles.card} id={`amenity-${i}`}>
                  <div className={styles.iconBox}>
                    <Icon size={26} />
                  </div>
                  <h3 className={styles.cardTitle}>{item.label}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
