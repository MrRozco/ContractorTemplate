import { ReactNode } from 'react';
import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  title: string | ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({ title, description, align = 'center' }: SectionHeaderProps) {
  return (
    <div className={`${styles.header} ${styles[`header--${align}`]}`}>
      <h2 className={styles.header__title}>{title}</h2>
      {description && <p className={styles.header__description}>{description}</p>}
    </div>
  );
}
