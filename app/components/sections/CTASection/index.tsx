import { ReactNode } from 'react';
import Button from '../../ui/Button';
import styles from './CTASection.module.scss';

interface CTAAction {
  text: string;
  href: string;
  variant: 'primary' | 'secondary' | 'outline';
  size?: 'base' | 'large';
}

interface CTASectionProps {
  title: string;
  description: string;
  actions: CTAAction[];
  background?: 'primary' | 'secondary' | 'dark';
}

export default function CTASection({ 
  title, 
  description, 
  actions,
  background = 'secondary' 
}: CTASectionProps) {
  return (
    <section className={`${styles.cta} ${styles[`cta--${background}`]}`}>
      <div className={styles.cta__content}>
        <h2 className={styles.cta__title}>{title}</h2>
        <p className={styles.cta__description}>{description}</p>
        <div className={styles.cta__actions}>
          {actions.map((action, index) => (
            <Button 
              key={index}
              href={action.href} 
              variant={action.variant}
              size={action.size || 'large'}
            >
              {action.text}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
