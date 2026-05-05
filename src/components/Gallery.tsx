'use client';
import { useState } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Gallery.module.css';
import ScrollReveal from './ScrollReveal';

const images = [
  { src: '/img/POOLWITHCHAIRS.jpg',    label: 'Adult Pool',             category: 'pool' },
  { src: '/img/Gazebo.jpg',            label: 'Gazebo & Rice Fields',   category: 'gazebo' },
  { src: '/img/Pavilion.jpg',          label: 'Pavilion',               category: 'pavilion' },
  { src: '/img/Kiddie Pool.jpg',       label: 'Kiddie Pool',            category: 'pool' },
  { src: '/img/COOKING GRILL AREA.jpg',label: 'Cooking & Grill Area',   category: 'kitchen' },
  { src: '/img/CR1.jpg',               label: 'Comfort Room',           category: 'room' },
  { src: '/img/CR2.jpg',               label: 'Comfort Room 2',         category: 'room' },
  { src: '/img/DEETS.jpg',             label: 'Resort Details',         category: 'other', contain: true },
];

export default function Gallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const open = (idx: number) => {
    setActiveIdx(idx);
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    setActiveIdx(null);
    document.body.style.overflow = '';
  };

  const prev = () => {
    if (activeIdx === null) return;
    setActiveIdx((activeIdx - 1 + images.length) % images.length);
  };

  const next = () => {
    if (activeIdx === null) return;
    setActiveIdx((activeIdx + 1) % images.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'Escape') close();
  };

  return (
    <section className={styles.section} id="gallery">
      <div className="container">
        <ScrollReveal direction="up">
          <div className={styles.header}>
            <span className={styles.tag}>Photo Tour</span>
            <h2 className="section-title">Resort Gallery</h2>
            <p className="section-subtitle">
              A glimpse of the serene and beautiful spaces waiting for you at Cruz&apos;s Farm.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {images.map((img, i) => (
            <ScrollReveal 
              key={i} 
              direction="up" 
              delay={Math.min(i, 3) * 80}
              className={`${i === 0 ? styles.featured : ''} ${i === 7 ? styles.wide : ''}`}
            >
              <div
                className={styles.item}
                onClick={() => open(i)}
                id={`gallery-item-${i}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && open(i)}
                aria-label={`View ${img.label}`}
              >
                <img src={img.src} alt={img.label} className={styles.img} />
                <div className={styles.overlay}>
                  <ZoomIn size={22} className={styles.zoomIcon} />
                  <span className={styles.imgLabel}>{img.label}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeIdx !== null && (
        <div
          className={styles.lightbox}
          onClick={close}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          id="gallery-lightbox"
          aria-modal="true"
          role="dialog"
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={close} aria-label="Close"><X size={22} /></button>

            <button className={`${styles.navBtn} ${styles.navPrev}`} onClick={prev} aria-label="Previous">
              <ChevronLeft size={24} />
            </button>

            <img src={images[activeIdx].src} alt={images[activeIdx].label} className={styles.lightboxImg} />

            <button className={`${styles.navBtn} ${styles.navNext}`} onClick={next} aria-label="Next">
              <ChevronRight size={24} />
            </button>

            <div className={styles.lightboxFooter}>
              <p className={styles.lightboxLabel}>{images[activeIdx].label}</p>
              <span className={styles.lightboxCount}>{activeIdx + 1} / {images.length}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
