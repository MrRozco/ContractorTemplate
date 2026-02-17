'use client';

import { ArrowRight } from 'lucide-react';
import Hero from './components/sections/Hero';
import Stats from './components/sections/Stats';
import Button from './components/ui/Button';
import InfoSection from './components/sections/InfoSection';
import ServicesGrid from './components/sections/ServicesGrid';
import ProjectsGrid from './components/sections/ProjectsGrid';
import CTASection from './components/sections/CTASection';
import { stats, services, featuredProjects, aboutPreview, hero, cta } from '../data/home';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={<>Building Your Dreams<br />Into Reality</>}
        description={hero.description}
        backgroundImage={hero.backgroundImage}
        variant="full"
        actions={
          <>
            <Button href="/projects" variant="primary" size="large" icon={<ArrowRight />}>
              View Our Projects
            </Button>
            <Button href="/contact" variant="outline" size="large">
              Get Free Quote
            </Button>
          </>
        }
      />

      {/* Stats Section */}
      <Stats stats={stats} />

      {/* About Preview Section */}
      <InfoSection
        title={aboutPreview.title}
        highlightWord="Construction"
        description={aboutPreview.description}
        features={aboutPreview.features}
        image={aboutPreview.image}
        imageAlt="Construction site"
        buttonText="Learn More About Us"
        buttonHref="/about"
        buttonIcon={<ArrowRight />}
        background="gray"
      />

      {/* Services Section */}
      <ServicesGrid
        title="Our Services"
        description="We offer comprehensive construction services tailored to meet your specific needs"
        services={services}
        background="white"
      />

      {/* Featured Projects */}
      <ProjectsGrid
        title="Featured Projects"
        description="Explore some of our recently completed projects that showcase our expertise"
        projects={featuredProjects}
        background="gray"
        showButton={true}
        buttonText="View All Projects"
        buttonHref="/projects"
        buttonIcon={<ArrowRight />}
      />

      {/* CTA Section */}
      <CTASection
        title={cta.title}
        description={cta.description}
        actions={[
          { text: 'Get Free Consultation', href: '/contact', variant: 'primary' },
          { text: 'Learn More', href: '/about', variant: 'outline' }
        ]}
        background="secondary"
      />
    </div>
  );
}

