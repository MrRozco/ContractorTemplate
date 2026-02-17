import Link from 'next/link';
import styles from './ProjectDetailCard.module.scss';
import { MapPin, Calendar, User } from 'lucide-react';

interface ProjectDetailCardProps {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  client: string;
  description: string;
  image: string;
}

export default function ProjectDetailCard({
  id,
  title,
  category,
  location,
  date,
  client,
  description,
  image,
}: ProjectDetailCardProps) {
  return (
    <Link href={`/projects/${id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.overlay}></div>
        <div className={styles.badge}>
          <span className={styles.badgeText}>{category}</span>
        </div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.details}>
          <div className={styles.detail}>
            <MapPin className={styles.icon} />
            <span>{location}</span>
          </div>
          <div className={styles.detail}>
            <Calendar className={styles.icon} />
            <span>{date}</span>
          </div>
          <div className={styles.detail}>
            <User className={styles.icon} />
            <span>{client}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
