import { ReactNode } from 'react';
import ServiceCard from '../../ui/ServiceCard';
import SectionHeader from '../../ui/SectionHeader';
import styles from './ServicesGrid.module.scss';

interface Service {
  icon: any;
  title: string;
  description: string;
}

interface ServicesGridProps {
  title?: string;
  description?: string;
  services: Service[];
  background?: 'white' | 'gray';
  columns?: 2 | 3;
}

export default function ServicesGrid({ 
  title, 
  description, 
  services, 
  background = 'white',
  columns = 3 
}: ServicesGridProps) {
  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        {title && <SectionHeader title={title} description={description} />}
        <div className={`${styles.grid} ${styles[`grid--${columns}cols`]}`}>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ServiceCard
                key={index}
                icon={<Icon />}
                title={service.title}
                description={service.description}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
