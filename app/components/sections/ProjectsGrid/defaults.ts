/**
 * Default data for ProjectsGrid component
 * Used as fallback when no CMS data is provided
 */

export const defaultProjectsGridData = {
  title: 'Our Recent Projects',
  description: 'Explore our portfolio of completed construction and renovation projects.',
  projects: [
    {
      id: 1,
      title: 'Modern Office Complex',
      category: 'Commercial',
      location: 'Downtown District',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'
    },
    {
      id: 2,
      title: 'Luxury Family Home',
      category: 'Residential',
      location: 'Maple Grove',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
    },
    {
      id: 3,
      title: 'Historic Building Restoration',
      category: 'Renovation',
      location: 'Heritage District',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
    },
    {
      id: 4,
      title: 'Retail Shopping Center',
      category: 'Commercial',
      location: 'Westside Plaza',
      image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800'
    },
    {
      id: 5,
      title: 'Mountain View Estate',
      category: 'Residential',
      location: 'Highland Hills',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'
    },
    {
      id: 6,
      title: 'Industrial Warehouse',
      category: 'Commercial',
      location: 'Industrial Park',
      image: 'https://images.unsplash.com/photo-1565008576549-57569a49371d?w=800'
    }
  ],
  background: 'gray' as const,
  showButton: true,
  buttonText: 'View All Projects',
  buttonHref: '/projects'
};
