import Link from 'next/link';
import type { HeroData } from '@/types/components';
import { defaultHeroData } from './defaults';
import styles from './Hero.module.scss';

interface HeroProps {
  data?: HeroData;
  // Legacy props for backward compatibility
  title?: string | React.ReactNode;
  description?: string;
  backgroundImage?: string;
  actions?: React.ReactNode;
  variant?: 'full' | 'medium';
  height?: 'full' | 'medium';
}

/**
 * Hero Component
 * 
 * Large header section with title, description, background image, and optional CTAs.
 * 
 * @param data - Hero data from CMS (optional, falls back to defaults)
 * @param title - Legacy: Direct title prop
 * @param description - Legacy: Direct description prop
 * 
 * @example
 * // With CMS data
 * <Hero data={heroData} />
 * 
 * // Without data (uses defaults)
 * <Hero />
 * 
 * // Legacy usage (still supported)
 * <Hero title="Welcome" description="Get started" />
 */
export default function Hero({ 
  data,
  title: legacyTitle, 
  description: legacyDescription, 
  backgroundImage: legacyBackgroundImage, 
  actions: legacyActions,
  variant: legacyVariant,
  height: legacyHeight = 'medium' 
}: HeroProps) {
  // Use data prop if provided, otherwise use legacy props or defaults
  const content = data || {
    title: legacyTitle || defaultHeroData.title,
    description: legacyDescription || defaultHeroData.description,
    backgroundImage: legacyBackgroundImage || defaultHeroData.backgroundImage,
    actions: legacyActions || defaultHeroData.actions,
    variant: legacyVariant || legacyHeight || defaultHeroData.variant
  };

  const displayVariant = content.variant || 'medium';
  
  return (
    <section className={`${styles.hero} ${displayVariant === 'medium' ? styles['hero--medium'] : ''}`}>
      <div className={styles.hero__overlay}></div>
      {content.backgroundImage && (
        <img 
          src={content.backgroundImage} 
          alt="Hero background" 
          className={styles.hero__background}
        />
      )}
      <div className={styles.hero__content}>
        <h1 className={styles.hero__title}>{content.title}</h1>
        <p className={styles.hero__description}>{content.description}</p>
        {content.actions && (
          <div className={styles.hero__actions}>
            {content.actions}
          </div>
        )}
      </div>
    </section>
  );
}
