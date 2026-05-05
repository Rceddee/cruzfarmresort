'use client';
import Link from 'next/link';
import { MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import styles from './Footer.module.css';

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      {/* Location Section */}
      <section className={styles.locationSection} id="location">
        <div className="container">
          <div className={styles.locHeader}>
            <span className={styles.tag}>Find Us</span>
            <h2 className={styles.locTitle}>Our Location</h2>
            <p className={styles.locDesc}>
              <MapPin size={16} style={{display:'inline', marginRight:'6px', verticalAlign:'middle'}} />
              WXWW+JJ9, Libis na Malaki, Angat, Bulacan
            </p>
          </div>
          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3854.8304358424484!2d120.9940288748798!3d14.946537385581832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397079f0a60b311%3A0xa0920d5898b96f56!2sCruz%E2%80%99s%20Farm%20Private%20Resort!5e0!3m2!1sen!2sph!4v1777998846711!5m2!1sen!2sph"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Cruz Farm Resort Location"
            />
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <div className={styles.ctaStrip}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h3 className={styles.ctaTitle}>Ready for your getaway?</h3>
            <p className={styles.ctaDesc}>Secure your slot today. Availability is limited!</p>
          </div>
          <Link href="/booking" className="btn-primary" id="footer-cta-btn">
            Book Now <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <div className={styles.brand}>
            <img src="/img/LOGO.jpg" alt="Cruz Farm Resort Logo" className={styles.footerLogo} />
            <div>
              <p className={styles.brandName}>Cruz&apos;s Farm Private Resort</p>
              <p className={styles.brandSub}>Est. 2022 · Angat, Bulacan</p>
            </div>
          </div>

          <div className={styles.links}>
            <a href="#about" className={styles.fLink}>About</a>
            <a href="#amenities" className={styles.fLink}>Amenities</a>
            <a href="#gallery" className={styles.fLink}>Gallery</a>
            <a href="#rates" className={styles.fLink}>Rates</a>
            <a href="#location" className={styles.fLink}>Location</a>
            <Link href="/booking" className={styles.fLink}>Book Now</Link>
          </div>

          <div className={styles.social}>
            <a
              href="https://www.facebook.com/CruzFarmPrivateResort"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              id="footer-facebook-btn"
              aria-label="Facebook Page"
            >
              <FacebookIcon size={20} />
              <span>Facebook</span>
            </a>
            <a
              href="https://m.me/CruzFarmPrivateResort"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              id="footer-messenger-btn"
              aria-label="Messenger"
            >
              <MessageCircle size={20} />
              <span>Messenger</span>
            </a>
          </div>
        </div>
        <div className={styles.copyright}>
          <p>© {new Date().getFullYear()} Cruz&apos;s Farm Private Resort. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating Messenger Button */}
      <a
        href="https://m.me/CruzFarmPrivateResort"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.messengerFloat}
        id="floating-messenger-btn"
        aria-label="Chat on Messenger"
      >
        <MessageCircle size={28} />
      </a>
    </>
  );
}
