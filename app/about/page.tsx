import type { Metadata } from 'next';
import Hero from '../components/sections/Hero';
import StorySection from '../components/sections/StorySection';
import ContentSection from '../components/sections/ContentSection';
import FeatureList from '../components/sections/FeatureList';
import TeamGrid from '../components/sections/TeamGrid';
import CTASection from '../components/sections/CTASection';
import { hero, companyStory, companyInfo, whyChooseUs, teamMembers, cta } from '../../data/about';

export const metadata: Metadata = {
  title: 'About Us - BuildCo Construction',
  description: 'Learn about BuildCo Construction, a leading construction company with 30+ years of experience in delivering quality projects.',
};

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={hero.title}
        description={hero.description}
        backgroundImage={hero.backgroundImage}
        height="medium"
      />

      {/* Company Story */}
      <StorySection
        title={companyStory.title}
        highlightWord="Story"
        paragraphs={companyStory.paragraphs}
        image={companyStory.image}
        imageAlt="Construction team"
        background="white"
      />

      {/* Mission, Vision, Values */}
      <ContentSection
        items={companyInfo}
        background="gray"
        columns={3}
      />

      {/* Why Choose Us */}
      <ContentSection
        title="Why Choose Us"
        description="We bring a unique combination of expertise, reliability, and innovation to every project"
        content={<FeatureList features={whyChooseUs} />}
        background="white"
      />

      {/* Team Section */}
      <TeamGrid
        title="Our Leadership Team"
        description="Meet the experienced professionals guiding BuildCo to new heights"
        members={teamMembers}
        background="gray"
      />

      {/* CTA Section */}
      <CTASection
        title={cta.title}
        description={cta.description}
        actions={[
          { text: 'Get In Touch', href: '/contact', variant: 'primary' }
        ]}
        background="secondary"
      />
    </div>
  );
}
