import styles from './ServiceCard.module.scss';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
}

export default function ServiceCard({ icon, title, description, link = '#' }: ServiceCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.card__iconWrapper}>
        {icon}
      </div>
      <h3 className={styles.card__title}>{title}</h3>
      <p className={styles.card__description}>{description}</p>
      <a href={link} className={styles.card__link}>
        Read More
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </a>
    </div>
  );
}
