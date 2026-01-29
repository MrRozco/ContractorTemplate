'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StorySection.module.scss';

interface StorySectionProps {
  title: string;
  highlightWord?: string;
  paragraphs: string[];
  image: string;
  imageAlt?: string;
  background?: 'white' | 'gray';
}

export default function StorySection({
  title,
  highlightWord,
  paragraphs,
  image,
  imageAlt = 'Story image',
  background = 'white'
}: StorySectionProps) {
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
        <h2>
          {parts[0]} <span>{highlightWord}</span>{parts[1]}
        </h2>
      );
    }
    return <h2>{title}</h2>;
  };

  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.content}>
            {renderTitle()}
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div 
            ref={imageRef}
            className={`${styles.imageBox} ${isVisible ? styles['imageBox--visible'] : ''}`}
          >
            <img src={image} alt={imageAlt} />
          </div>
        </div>
      </div>
    </section>
  );
}
