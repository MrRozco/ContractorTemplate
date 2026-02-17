import styles from './InfoCard.module.scss';
import { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function InfoCard({ icon: Icon, title, description }: InfoCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.iconBox}>
        <Icon className={styles.icon} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
