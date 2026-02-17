'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import Button from '../../ui/Button';
import styles from './InfoSection.module.scss';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface InfoSectionProps {
  title: string;
  highlightWord?: string;
  description: string;
  features: Feature[];
  image: string;
  imageAlt?: string;
  buttonText: string;
  buttonHref: string;
  buttonIcon?: ReactNode;
  reverse?: boolean;
  background?: 'white' | 'gray';
}

export default function InfoSection({
  title,
  highlightWord,
  description,
  features,
  image,
  imageAlt = 'Section image',
  buttonText,
  buttonHref,
  buttonIcon,
  reverse = false,
  background = 'gray'
}: InfoSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const renderTitle = () => {
    if (highlightWord && title.includes(highlightWord)) {
      const parts = title.split(highlightWord);
      return (
        <h2 className={styles.content__title}>
          {parts[0]}
          <span className={styles.highlight}>{highlightWord}</span>
          {parts[1]}
        </h2>
      );
    }
    return <h2 className={styles.content__title}>{title}</h2>;
  };

  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        <div className={`${styles.grid} ${reverse ? styles['grid--reverse'] : ''}`}>
          <div className={styles.content}>
            {renderTitle()}
            <p className={styles.content__text}>{description}</p>
            <div className={styles.content__features}>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className={styles.feature}>
                    <Icon className={styles.feature__icon} />
                    <div>
                      <h3 className={styles.feature__title}>{feature.title}</h3>
                      <p className={styles.feature__description}>{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button href={buttonHref} variant="secondary" icon={buttonIcon}>
              {buttonText}
            </Button>
          </div>
          <div 
            ref={imageRef}
            className={`${styles.imageBox} ${isVisible ? styles['imageBox--visible'] : ''}`}
          >
            <div className={styles.imageBox__wrapper}>
              <img 
                src={image}
                alt={imageAlt}
                className={styles.imageBox__image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
