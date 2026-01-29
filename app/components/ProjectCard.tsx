import Link from 'next/link';
import styles from './ProjectCard.module.scss';

interface ProjectCardProps {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
}

export default function ProjectCard({ id, title, category, location, image }: ProjectCardProps) {
  return (
    <Link href={`/projects/${id}`} className={styles.card}>
      <div className={styles.card__imageWrapper}>
        <img 
          src={image} 
          alt={title} 
          className={styles.card__image}
        />
        <div className={styles.card__overlay}></div>
        <div className={styles.card__badge}>{category}</div>
      </div>
      <h3 className={styles.card__title}>{title}</h3>
      <p className={styles.card__location}>{location}</p>
    </Link>
  );
}
