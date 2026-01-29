'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Stats.module.scss';

interface Stat {
  value: string;
  label: string;
}

interface StatsProps {
  stats: Stat[];
  background?: 'primary' | 'secondary' | 'dark';
  variant?: 'primary' | 'secondary' | 'dark'; // Add variant prop as alias for compatibility
}

function AnimatedNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateValue();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateValue = () => {
    // Extract number and suffix from value (e.g., "500+" -> number: 500, suffix: "+")
    const matches = value.match(/^([\d,]+\.?\d*)([+%]?)$/);
    if (!matches) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseFloat(matches[1].replace(/,/g, ''));
    const suffix = matches[2];
    const duration = 2000; // 2 seconds
    const startTime = Date.now();

    const easeOutQuad = (t: number): number => {
      return t * (2 - t); // Easing function that slows down at the end
    };

    const updateValue = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuad(progress);
      const currentValue = easedProgress * targetNumber;

      // Format the number with commas if original had them
      const formattedValue = matches[1].includes(',')
        ? Math.floor(currentValue).toLocaleString()
        : matches[1].includes('.')
        ? currentValue.toFixed(1)
        : Math.floor(currentValue).toString();

      setDisplayValue(formattedValue + suffix);

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      } else {
        setDisplayValue(value); // Set final value to ensure exact match
      }
    };

    requestAnimationFrame(updateValue);
  };

  return (
    <div ref={elementRef} className={styles.stats__value}>
      {displayValue}
    </div>
  );
}

export default function Stats({ stats, background, variant }: StatsProps) {
  const displayBg = background || variant || 'primary'; // Use background if provided, otherwise variant, fallback to primary
  
  return (
    <section className={`${styles.stats} ${styles[`stats--${displayBg}`]}`}>
      <div className={styles.stats__container}>
        <div className={styles.stats__grid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.stats__item}>
              <AnimatedNumber value={stat.value} />
              <div className={styles.stats__label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
