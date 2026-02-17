import styles from './ContactInfo.module.scss';
import { LucideIcon } from 'lucide-react';

interface ContactInfoItem {
  icon: LucideIcon;
  title: string;
  content: React.ReactNode;
}

interface ContactInfoProps {
  items: ContactInfoItem[];
}

export default function ContactInfo({ items }: ContactInfoProps) {
  return (
    <div className={styles.contactInfo}>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div key={index} className={styles.infoItem}>
            <div className={styles.iconBox}>
              <Icon className={styles.icon} />
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{item.title}</h3>
              <div className={styles.details}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
