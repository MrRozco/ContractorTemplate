/**
 * Default data for ContentSection component
 * Used as fallback when no CMS data is provided
 */

import { Hammer, Shield, Clock } from 'lucide-react';

export const defaultContentSectionData = {
  title: 'Why Choose Us',
  description: 'We deliver exceptional construction services with a focus on quality, safety, and timely completion.',
  items: [
    {
      icon: Hammer,
      title: 'Expert Craftsmanship',
      description: 'Our skilled team brings decades of combined experience to every project, ensuring superior quality and attention to detail.'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'We maintain the highest safety standards on all job sites, protecting our workers and your property throughout the construction process.'
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'We respect your schedule and budget, delivering projects on time without compromising on quality or craftsmanship.'
    }
  ],
  background: 'white' as const,
  columns: 3 as const
};
