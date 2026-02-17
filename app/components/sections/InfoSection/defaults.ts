/**
 * Default data for InfoSection component
 * Used as fallback when no CMS data is provided
 */

import { Hammer, Award, Users } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export const defaultInfoSectionData = {
  title: 'Building Excellence Since 1990',
  highlightWord: 'Excellence',
  description: 'We are a full-service construction company dedicated to delivering exceptional results. Our experienced team combines traditional craftsmanship with modern techniques to bring your vision to life.',
  features: [
    {
      icon: Hammer,
      title: 'Expert Craftsmanship',
      description: 'Skilled professionals with decades of combined experience.'
    },
    {
      icon: Award,
      title: 'Award-Winning Projects',
      description: 'Recognized for excellence in design and execution.'
    },
    {
      icon: Users,
      title: 'Client-Focused Approach',
      description: 'Your satisfaction is our top priority from start to finish.'
    }
  ],
  image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
  imageAlt: 'Construction team at work',
  buttonText: 'Learn More About Us',
  buttonHref: '/about',
  buttonIcon: ArrowRight,
  reverse: false,
  background: 'gray' as const
};
