 'use client';

import { useState } from 'react';
import Hero from '../components/sections/Hero';
import FilterSection from '../components/sections/FilterSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import Stats from '../components/sections/Stats';
import CTASection from '../components/sections/CTASection';
import { hero, filters, projects, stats, cta } from '../../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={hero.title}
        description={hero.description}
        backgroundImage={hero.backgroundImage}
        height="medium"
      />

      {/* Filter Section */}
      <FilterSection
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter}
        background="white"
      />

      {/* Projects Grid */}
      <ProjectsSection
        projects={filteredProjects}
        background="gray"
      />

      {/* Stats Section */}
      <Stats stats={stats} variant="dark" />

      {/* CTA Section */}
      <CTASection
        title={cta.title}
        description={cta.description}
        actions={[
          { text: 'Start Your Project', href: '/contact', variant: 'primary' }
        ]}
        background="secondary"
      />
    </div>
  );
}
