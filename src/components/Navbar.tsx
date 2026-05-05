'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    // Set initial state based on current scroll position
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route-level hash clicks
  const close = () => setMenuOpen(false);

  // If not on the homepage, force the navbar to look "scrolled" (dark background)
  // so that the white text is always visible against light backgrounds.
  const isScrolled = scrolled || pathname !== '/';

  const links = [
    { href: '/#about',     label: 'About' },
    { href: '/#amenities', label: 'Amenities' },
    { href: '/#gallery',   label: 'Gallery' },
    { href: '/#rates',     label: 'Rates' },
    { href: '/#location',  label: 'Location' },
  ];

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo} onClick={close}>
          <Image src="/img/LOGO.jpg" alt="Cruz Farm Resort Logo" width={44} height={44} className={styles.logoImg} />
          <div className={styles.logoText}>
            <span className={styles.logoTitle}>Cruz&apos;s Farm</span>
            <span className={styles.logoSub}>Private Resort</span>
          </div>
        </Link>

        {/* Desktop + animated mobile dropdown */}
        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.link} onClick={close}>{l.label}</Link>
            </li>
          ))}
          <li>
            <Link href="/booking" className={styles.bookBtn} onClick={close}>
              Book Now
            </Link>
          </li>
        </ul>

        <button
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  );
}
