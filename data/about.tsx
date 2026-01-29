import { CheckCircle, Award, Target, Shield } from 'lucide-react';
import { ReactElement } from 'react';

export const hero = {
  title: 'About Us',
  description: 'Building Excellence Since 1990',
  backgroundImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920'
};

export const companyStory = {
  title: 'Our Story',
  paragraphs: [
    "Founded in 1990, BuildCo has grown from a small local contractor to one of the region's most trusted construction companies. With over three decades of experience, we've completed more than 500 projects ranging from residential homes to large commercial complexes.",
    "Our success is built on a foundation of integrity, quality craftsmanship, and unwavering commitment to our clients. We believe that every project, regardless of size, deserves the same level of dedication and attention to detail.",
    "Today, we continue to push the boundaries of what's possible in construction, embracing new technologies and sustainable practices while maintaining the traditional values that have made us successful."
  ],
  image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800'
};

export const companyInfo: Array<{ icon: any; title: string; description: string }> = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To deliver exceptional construction services that exceed expectations, building lasting relationships through quality, integrity, and innovation.',
  },
  {
    icon: Award,
    title: 'Our Vision',
    description: 'To be the leading construction company in the region, recognized for our commitment to excellence, sustainability, and customer satisfaction.',
  },
  {
    icon: Shield,
    title: 'Our Values',
    description: "Integrity, quality, safety, and customer focus guide everything we do. We're committed to delivering projects that stand the test of time.",
  },
];

export const whyChooseUs: Array<{ icon: any; title: string; description: string }> = [
  {
    icon: CheckCircle,
    title: 'Licensed & Insured',
    description: 'Fully licensed, bonded, and insured for your peace of mind and protection.',
  },
  {
    icon: CheckCircle,
    title: 'Experienced Team',
    description: 'Over 150 skilled professionals with decades of combined experience.',
  },
  {
    icon: CheckCircle,
    title: 'Quality Materials',
    description: 'We use only premium materials from trusted suppliers for lasting results.',
  },
  {
    icon: CheckCircle,
    title: 'On-Time Delivery',
    description: '98% of our projects are completed on or ahead of schedule.',
  },
  {
    icon: CheckCircle,
    title: 'Competitive Pricing',
    description: 'Transparent pricing with detailed quotes and no hidden fees.',
  },
  {
    icon: CheckCircle,
    title: 'Safety First',
    description: 'OSHA-compliant safety standards on every job site, every day.',
  },
];

export const teamMembers = [
  {
    name: 'John Anderson',
    role: 'CEO & Founder',
    experience: '30+ years in construction management',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  },
  {
    name: 'Sarah Mitchell',
    role: 'Chief Operating Officer',
    experience: 'Expert in operations and logistics',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    name: 'Michael Chen',
    role: 'Lead Architect',
    experience: 'Award-winning design portfolio',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Project Director',
    experience: 'Specialist in large-scale projects',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
  },
];

export const cta = {
  title: 'Ready to Work With Us?',
  description: 'Join hundreds of satisfied clients who have trusted us with their construction projects'
};
