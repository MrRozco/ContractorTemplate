/**
 * Default data for ServicesGrid component
 * Used as fallback when no CMS data is provided
 */

import { Building, Award, Users, Clock } from 'lucide-react';
import type { ServicesGridData } from '@/app/types/components';

export const defaultServicesGridData: ServicesGridData = {
  title: 'Our Services',
  description: 'Comprehensive construction solutions tailored to your needs',
  background: 'gray',
  columns: 3,
  services: [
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
  ]
};
