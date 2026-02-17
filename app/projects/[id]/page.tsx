import { notFound } from 'next/navigation';
import Hero from '../../components/sections/Hero';
import BeforeAfterSlider from '../../components/sections/BeforeAfterSlider';
import Button from '../../components/ui/Button';
import { ArrowLeft, MapPin, Calendar, User, Clock, Ruler, DollarSign } from 'lucide-react';
import { projects } from '../../../data/projects';
import styles from '../../../styles/pages/ProjectDetail.module.scss';

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id.toString(),
  }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) {
    notFound();
  }

  return (
    <div className={styles.projectDetail}>
      {/* Hero Section */}
      <Hero
        title={project.title}
        description={project.description}
        backgroundImage={project.image}
        height="medium"
      />

      {/* Back Button */}
      <section className={styles.backSection}>
        <div className={styles.container}>
          <Button variant="outline" href="/projects" icon={<ArrowLeft size={20} />}>
            Back to Projects
          </Button>
        </div>
      </section>

      {/* Project Details */}
      <section className={styles.detailsSection}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <MapPin className={styles.detailIcon} />
              <div>
                <h3>Location</h3>
                <p>{project.location}</p>
              </div>
            </div>
            <div className={styles.detailCard}>
              <Calendar className={styles.detailIcon} />
              <div>
                <h3>Completed</h3>
                <p>{project.date}</p>
              </div>
            </div>
            <div className={styles.detailCard}>
              <User className={styles.detailIcon} />
              <div>
                <h3>Client</h3>
                <p>{project.client}</p>
              </div>
            </div>
            {project.duration && (
              <div className={styles.detailCard}>
                <Clock className={styles.detailIcon} />
                <div>
                  <h3>Duration</h3>
                  <p>{project.duration}</p>
                </div>
              </div>
            )}
            {project.size && (
              <div className={styles.detailCard}>
                <Ruler className={styles.detailIcon} />
                <div>
                  <h3>Size</h3>
                  <p>{project.size}</p>
                </div>
              </div>
            )}
            {project.budget && (
              <div className={styles.detailCard}>
                <DollarSign className={styles.detailIcon} />
                <div>
                  <h3>Budget</h3>
                  <p>{project.budget}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Before & After */}
      {project.beforeImage && project.afterImage && (
        <section className={styles.beforeAfterSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Before & After</h2>
              <p>See the transformation of this project from start to finish</p>
            </div>
            <BeforeAfterSlider
              beforeImage={project.beforeImage}
              afterImage={project.afterImage}
              beforeLabel="Before"
              afterLabel="After"
            />
          </div>
        </section>
      )}

      {/* Full Description */}
      {project.fullDescription && (
        <section className={styles.descriptionSection}>
          <div className={styles.container}>
            <div className={styles.contentGrid}>
              <div className={styles.mainContent}>
                <h2>Project Overview</h2>
                <p>{project.fullDescription}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Highlights & Challenges */}
      {(project.highlights || project.challenges) && (
        <section className={styles.highlightsSection}>
          <div className={styles.container}>
            <div className={styles.highlightsGrid}>
              {project.highlights && (
                <div className={styles.highlightBox}>
                  <h3>Project Highlights</h3>
                  <ul>
                    {project.highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}
              {project.challenges && (
                <div className={styles.highlightBox}>
                  <h3>Challenges Overcome</h3>
                  <ul>
                    {project.challenges.map((challenge, index) => (
                      <li key={index}>{challenge}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how we can bring your vision to life</p>
            <Button variant="primary" size="large" href="/contact">
              Get In Touch
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
