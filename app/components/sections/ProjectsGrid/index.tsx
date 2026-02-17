import { ReactNode } from 'react';
import ProjectCard from '../../ui/ProjectCard';
import SectionHeader from '../../ui/SectionHeader';
import Button from '../../ui/Button';
import styles from './ProjectsGrid.module.scss';

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
}

interface ProjectsGridProps {
  title?: string;
  description?: string;
  projects: Project[];
  background?: 'white' | 'gray';
  showButton?: boolean;
  buttonText?: string;
  buttonHref?: string;
  buttonIcon?: ReactNode;
}

export default function ProjectsGrid({ 
  title, 
  description, 
  projects, 
  background = 'gray',
  showButton = false,
  buttonText = 'View All Projects',
  buttonHref = '/projects',
  buttonIcon
}: ProjectsGridProps) {
  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        {title && <SectionHeader title={title} description={description} />}
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              id={project.id}
              title={project.title}
              category={project.category}
              location={project.location}
              image={project.image}
            />
          ))}
        </div>
        {showButton && (
          <div className={styles.buttonWrapper}>
            <Button href={buttonHref} variant="secondary" icon={buttonIcon}>
              {buttonText}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
