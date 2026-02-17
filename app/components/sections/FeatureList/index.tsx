import styles from './FeatureList.module.scss';
import { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface FeatureListProps {
  features: Feature[];
  columns?: 2 | 3;
}

export default function FeatureList({ features, columns = 3 }: FeatureListProps) {
  const gridClass = columns === 2 ? styles.gridTwo : styles.gridThree;

  return (
    <div className={`${styles.featureGrid} ${gridClass}`}>
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div key={index} className={styles.feature}>
            <div className={styles.iconWrapper}>
              <Icon className={styles.icon} />
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.description}>{feature.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
