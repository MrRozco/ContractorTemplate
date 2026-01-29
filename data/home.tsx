import { ArrowRight, CheckCircle, Users, Award, Building, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '30+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '150+', label: 'Expert Team' }
];

export const services: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: Building,
    title: 'General Construction',
    description: 'Complete construction services from foundation to finishing, ensuring quality at every stage of your project.'
  },
  {
    icon: Award,
    title: 'Building Renovation',
    description: 'Transform existing structures with our expert renovation services, breathing new life into old buildings.'
  },
  {
    icon: Users,
    title: 'Architecture Design',
    description: 'Creative and functional architectural designs that blend aesthetics with practicality for stunning results.'
  },
  {
    icon: Clock,
    title: 'Project Management',
    description: 'Professional oversight ensuring your project stays on schedule, within budget, and meets all specifications.'
  },
  {
    icon: Building,
    title: 'Interior Design',
    description: 'Custom interior solutions that maximize space functionality while creating beautiful living environments.'
  },
  {
    icon: Award,
    title: 'Consulting Services',
    description: 'Expert advice and guidance for all your construction needs, from planning to execution.'
  }
];

export const featuredProjects = [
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
];

export const aboutPreview = {
  title: 'We Are Professional Construction Company',
  description: 'With over three decades of experience in the construction industry, we have built a reputation for delivering exceptional quality and innovative solutions. Our team of skilled professionals is dedicated to turning your vision into reality.',
  features: [
    {
      icon: CheckCircle,
      title: 'Quality Construction',
      description: 'We use only the best materials and latest techniques to ensure durability and excellence.'
    },
    {
      icon: CheckCircle,
      title: 'Expert Team',
      description: 'Our certified professionals bring years of expertise to every project.'
    },
    {
      icon: CheckCircle,
      title: 'On-Time Delivery',
      description: 'We pride ourselves on completing projects on schedule without compromising quality.'
    }
  ],
  image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800'
};

export const hero = {
  title: 'Building Your Dreams Into Reality',
  description: 'Professional construction services with 30+ years of excellence in delivering quality projects on time and within budget',
  backgroundImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920'
};

export const cta = {
  title: 'Ready to Start Your Project?',
  description: "Let's discuss how we can bring your construction vision to life with our expertise and dedication"
};
