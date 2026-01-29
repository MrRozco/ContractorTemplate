import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__main}>
        <div className={styles.footer__grid}>
          {/* About Section */}
          <div>
            <h3 className={styles.footer__logo}>
              <span className={styles.footer__logoPrimary}>BUILD</span>
              <span className={styles.footer__logoAccent}>CO</span>
            </h3>
            <p className={styles.footer__description}>
              Leading construction company delivering excellence in building, renovation, and infrastructure projects since 1990.
            </p>
            <div className={styles.footer__social}>
              <a href="#" className={styles.footer__socialLink}><Facebook /></a>
              <a href="#" className={styles.footer__socialLink}><Twitter /></a>
              <a href="#" className={styles.footer__socialLink}><Instagram /></a>
              <a href="#" className={styles.footer__socialLink}><Linkedin /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={styles.footer__sectionTitle}>Quick Links</h3>
            <ul className={styles.footer__links}>
              <li><Link href="/" className={styles.footer__link}>Home</Link></li>
              <li><Link href="/about" className={styles.footer__link}>About Us</Link></li>
              <li><Link href="/projects" className={styles.footer__link}>Our Projects</Link></li>
              <li><Link href="/contact" className={styles.footer__link}>Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={styles.footer__sectionTitle}>Our Services</h3>
            <ul className={styles.footer__links}>
              <li className={styles.footer__link}>General Construction</li>
              <li className={styles.footer__link}>Building Renovation</li>
              <li className={styles.footer__link}>Architecture Design</li>
              <li className={styles.footer__link}>Interior Design</li>
              <li className={styles.footer__link}>Project Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={styles.footer__sectionTitle}>Contact Us</h3>
            <ul>
              <li className={styles.footer__contactItem}>
                <MapPin />
                <span>123 Construction Ave, Building City, ST 12345</span>
              </li>
              <li className={styles.footer__contactItem}>
                <Phone />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
              <li className={styles.footer__contactItem}>
                <Mail />
                <a href="mailto:info@construction.com">info@construction.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.footer__bottom}>
        <div className={styles.footer__bottomContent}>
          <p>&copy; {new Date().getFullYear()} BuildCo Construction. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
