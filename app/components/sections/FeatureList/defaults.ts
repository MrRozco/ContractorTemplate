/**
 * Default data for FeatureList component
 * Used as fallback when no CMS data is provided
 */

import { Hammer, Users, Award, Clock, Shield, TrendingUp } from 'lucide-react';

export const defaultFeatureListData = {
  features: [
    {
      icon: Hammer,
      title: 'Expert Craftsmanship',
      description: 'Our skilled team delivers superior quality with attention to every detail of your project.'
    },
    {
      icon: Users,
      title: 'Dedicated Team',
      description: 'Professional contractors committed to bringing your vision to life with excellence.'
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Recognized for outstanding quality and innovation in construction and design.'
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'We respect your schedule and consistently deliver projects on time, every time.'
    },
    {
      icon: Shield,
      title: 'Fully Insured',
      description: 'Complete insurance coverage and certifications for your peace of mind.'
    },
    {
      icon: TrendingUp,
      title: 'Proven Track Record',
      description: 'Hundreds of successful projects and satisfied clients over 30+ years.'
    }
  ],
  columns: 3 as const
};
