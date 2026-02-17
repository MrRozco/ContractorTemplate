'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Button from '../../ui/Button';
import styles from './Navbar.module.scss';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      {/* Top Bar */}
      <div className={styles.navbar__topBar}>
        <div className={styles.navbar__topContent}>
          <div className={styles.navbar__contact}>
            <a href="tel:+1234567890" className={styles.navbar__contactItem}>
              <Phone />
              <span>+1 (234) 567-890</span>
            </a>
            <a href="mailto:info@construction.com" className={styles.navbar__contactItem}>
              <Mail />
              <span>info@construction.com</span>
            </a>
          </div>
          <div>
            <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={styles.navbar__main}>
        <div className={styles.navbar__content}>
          {/* Logo */}
          <Link href="/" className={styles.navbar__logo}>
            <span className={styles.navbar__logoPrimary}>BUILD</span>
            <span className={styles.navbar__logoAccent}>CO</span>
          </Link>

          {/* Desktop Menu */}
          <div className={styles.navbar__menu}>
            <Link href="/" className={styles.navbar__link}>Home</Link>
            <Link href="/about" className={styles.navbar__link}>About</Link>
            <Link href="/projects" className={styles.navbar__link}>Projects</Link>
            <Link href="/contact" className={styles.navbar__link}>Contact</Link>
            <div className={styles.navbar__cta}>
              <Button href="/contact" variant="primary">Get Quote</Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={styles.navbar__mobileToggle}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className={styles.navbar__mobileMenu}>
            <div className={styles.navbar__mobileLinks}>
              <Link href="/" className={styles.navbar__link} onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link href="/about" className={styles.navbar__link} onClick={() => setIsOpen(false)}>
                About
              </Link>
              <Link href="/projects" className={styles.navbar__link} onClick={() => setIsOpen(false)}>
                Projects
              </Link>
              <Link href="/contact" className={styles.navbar__link} onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              <Button href="/contact" variant="primary" onClick={() => setIsOpen(false)}>
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
