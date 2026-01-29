export const hero = {
  title: 'Our Projects',
  description: 'Explore our portfolio of successful construction projects',
  backgroundImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1920'
};

export const filters = [
  { label: 'All Projects', value: 'all' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Residential', value: 'residential' },
  { label: 'Industrial', value: 'industrial' },
];

export const projects = [
  {
    id: 1,
    title: 'Modern Office Complex',
    category: 'commercial',
    location: 'Downtown Business District',
    date: '2025',
    client: 'Tech Corp Solutions',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    description: 'A state-of-the-art 15-story office building with sustainable design features and modern amenities.',
    beforeImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
    afterImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800',
    duration: '18 months',
    size: '250,000 sq ft',
    budget: '$45M',
    fullDescription: 'This ambitious project transformed a vacant downtown lot into a stunning 15-story office complex. The building features floor-to-ceiling windows, LEED Gold certification, and smart building technology throughout. Key features include a rooftop garden, fitness center, and underground parking for 300 vehicles.',
    challenges: [
      'Complex foundation work in urban environment',
      'Integration of advanced HVAC systems',
      'Coordination with city infrastructure upgrades'
    ],
    highlights: [
      'LEED Gold certified sustainable design',
      'Smart building automation systems',
      'Rooftop garden and recreational spaces',
      'Energy-efficient glass facade'
    ]
  },
  {
    id: 2,
    title: 'Luxury Villa Estate',
    category: 'residential',
    location: 'Hillside Residences',
    date: '2024',
    client: 'Private Client',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    description: 'Custom-designed luxury villa featuring contemporary architecture and premium finishes throughout.',
    beforeImage: 'https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800',
    afterImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    duration: '14 months',
    size: '8,500 sq ft',
    budget: '$3.2M',
    fullDescription: 'A stunning custom luxury villa perched on a hillside with panoramic views. This residence combines modern architecture with natural materials, featuring an infinity pool, home theater, wine cellar, and smart home integration.',
    challenges: [
      'Hillside construction and foundation work',
      'Custom millwork and imported materials',
      'Integration of high-end smart home systems'
    ],
    highlights: [
      'Infinity pool with city views',
      'Floor-to-ceiling glass walls',
      'Custom Italian marble throughout',
      'State-of-the-art home automation'
    ]
  },
  {
    id: 3,
    title: 'Manufacturing Facility',
    category: 'industrial',
    location: 'Industrial Park Zone',
    date: '2024',
    client: 'Manufacturing Inc',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    description: 'Large-scale industrial facility with advanced logistics infrastructure and energy-efficient systems.',
    beforeImage: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800',
    afterImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800',
    duration: '20 months',
    size: '150,000 sq ft',
    budget: '$28M',
    fullDescription: 'A comprehensive industrial facility designed for modern manufacturing operations. The facility includes advanced automation systems, sustainable energy solutions, and optimized workflow design to maximize efficiency and productivity.',
    challenges: [
      'Installation of heavy machinery foundations',
      'Complex electrical and automation systems',
      'Coordination with industrial equipment suppliers'
    ],
    highlights: [
      'Automated production line integration',
      'Solar panel array on roof',
      'Advanced ventilation and climate control',
      'Integrated warehouse management system'
    ]
  },
  {
    id: 4,
    title: 'Shopping Mall Renovation',
    category: 'commercial',
    location: 'City Center',
    date: '2024',
    client: 'Retail Ventures',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800',
    description: 'Complete renovation of a 200,000 sq ft shopping center with modern design and improved customer experience.',
    beforeImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    afterImage: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800'
  },
  {
    id: 5,
    title: 'Residential Community',
    category: 'residential',
    location: 'Suburban Area',
    date: '2023',
    client: 'Urban Development Co',
    image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800',
    description: '50-unit residential community featuring modern townhouses and shared amenities.',
    beforeImage: 'https://images.unsplash.com/photo-1503174971373-b1f69850bded?w=800',
    afterImage: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800'
  },
  {
    id: 6,
    title: 'Healthcare Center',
    category: 'commercial',
    location: 'Medical District',
    date: '2023',
    client: 'Healthcare Systems',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
    description: 'Modern healthcare facility with cutting-edge medical technology and patient-centered design.',
    beforeImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800',
    afterImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800'
  },
  {
    id: 7,
    title: 'Warehouse Complex',
    category: 'industrial',
    location: 'Logistics Hub',
    date: '2023',
    client: 'Distribution Network',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800',
    description: '300,000 sq ft distribution center with automated systems and sustainable features.',
    beforeImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800',
    afterImage: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800'
  },
  {
    id: 8,
    title: 'Boutique Hotel',
    category: 'commercial',
    location: 'Historic Downtown',
    date: '2023',
    client: 'Hospitality Group',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
    description: 'Boutique hotel conversion preserving historical architecture while adding modern luxury amenities.',
    beforeImage: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800',
    afterImage: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800'
  },
  {
    id: 9,
    title: 'Custom Home Build',
    category: 'residential',
    location: 'Lakeside Properties',
    date: '2022',
    client: 'Private Client',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    description: 'Stunning lakefront residence with panoramic views and sustainable building practices.',
    beforeImage: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800',
    afterImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
  }
];

export const stats = [
  { value: '500+', label: 'Completed Projects' },
  { value: '2M+', label: 'Square Feet Built' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '45', label: 'Awards Won' },
];

export const cta = {
  title: 'Have a Project in Mind?',
  description: "Let's discuss how we can help bring your construction vision to life"
};
