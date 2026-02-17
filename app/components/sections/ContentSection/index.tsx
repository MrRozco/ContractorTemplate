import { ReactNode } from 'react';
import InfoCard from '../../ui/InfoCard';
import SectionHeader from '../../ui/SectionHeader';
import styles from './ContentSection.module.scss';

interface ContentItem {
  icon: any;
  title: string;
  description: string;
}

interface ContentSectionProps {
  title?: string;
  description?: string;
  content?: ReactNode;
  items?: ContentItem[];
  background?: 'white' | 'gray';
  columns?: 2 | 3;
}

export default function ContentSection({ 
  title, 
  description, 
  content,
  items,
  background = 'white',
  columns = 3
}: ContentSectionProps) {
  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        {title && <SectionHeader title={title} description={description} />}
        {content}
        {items && (
          <div className={`${styles.grid} ${styles[`grid--${columns}cols`]}`}>
            {items.map((item, index) => (
              <InfoCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
