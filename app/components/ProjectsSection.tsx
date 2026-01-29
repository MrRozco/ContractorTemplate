import ProjectDetailCard from './ProjectDetailCard';
import styles from '../../styles/components/ProjectsSection.module.scss';

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  client: string;
  description: string;
  image: string;
}

interface ProjectsSectionProps {
  projects: Project[];
  background?: 'white' | 'gray';
}

export default function ProjectsSection({ projects, background = 'gray' }: ProjectsSectionProps) {
  return (
    <section className={`${styles.projectsSection} ${styles[background]}`}>
      <div className={styles.container}>
        {projects.length > 0 ? (
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <ProjectDetailCard
                key={project.id}
                id={project.id}
                title={project.title}
                category={project.category}
                location={project.location}
                date={project.date}
                client={project.client}
                description={project.description}
                image={project.image}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
