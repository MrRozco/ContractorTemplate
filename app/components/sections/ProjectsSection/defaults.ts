/**
 * Default data for ProjectsSection component
 * Used as fallback when no CMS data is provided
 */

import type { ProjectsSectionData } from '@/app/types/components';

export const defaultProjectsSectionData: ProjectsSectionData = {
  title: 'Featured Projects',
  description: 'Explore our portfolio of successful construction projects',
  background: 'white',
  viewAllLink: '/projects',
  projects: [
    {
      id: 1,
      title: 'Modern Office Complex',
      category: 'Commercial',
      location: 'Downtown Business District',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
    },
    {
      id: 2,
      title: 'Luxury Villa Estate',
      category: 'Residential',
      location: 'Hillside Residences',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    },
    {
      id: 3,
      title: 'Manufacturing Facility',
      category: 'Industrial',
      location: 'Industrial Park Zone',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'
    }
  ]
};
