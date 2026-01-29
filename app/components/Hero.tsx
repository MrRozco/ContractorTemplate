import Link from 'next/link';
import styles from './Hero.module.scss';

interface HeroProps {
  title: string | React.ReactNode;
  description: string;
  backgroundImage?: string;
  actions?: React.ReactNode;
  variant?: 'full' | 'medium';
  height?: 'full' | 'medium'; // Add height prop as alias to variant for compatibility
}

export default function Hero({ 
  title, 
  description, 
  backgroundImage, 
  actions,
  variant,
  height = 'medium' 
}: HeroProps) {
  const displayVariant = variant || height; // Use variant if provided, otherwise use height
  
  return (
    <section className={`${styles.hero} ${displayVariant === 'medium' ? styles['hero--medium'] : ''}`}>
      <div className={styles.hero__overlay}></div>
      {backgroundImage && (
        <img 
          src={backgroundImage} 
          alt="Hero background" 
          className={styles.hero__background}
        />
      )}
      <div className={styles.hero__content}>
        <h1 className={styles.hero__title}>{title}</h1>
        <p className={styles.hero__description}>{description}</p>
        {actions && (
          <div className={styles.hero__actions}>
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
