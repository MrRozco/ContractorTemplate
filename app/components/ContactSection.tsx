import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';
import styles from '../../styles/components/ContactSection.module.scss';
import { LucideIcon } from 'lucide-react';

interface ContactInfoItem {
  icon: LucideIcon;
  title: string;
  content: React.ReactNode;
}

interface ContactSectionProps {
  title: string;
  description: string;
  contactItems: ContactInfoItem[];
  background?: 'white' | 'gray';
}

export default function ContactSection({ 
  title, 
  description, 
  contactItems,
  background = 'white' 
}: ContactSectionProps) {
  return (
    <section className={`${styles.contactSection} ${styles[background]}`}>
      <div className={styles.container}>
        <div className={styles.contactGrid}>
          {/* Contact Information */}
          <div className={styles.contactIntro}>
            <h2>{title}</h2>
            <p>{description}</p>
            <ContactInfo items={contactItems} />
          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
