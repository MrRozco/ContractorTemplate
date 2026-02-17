/**
 * Default data for Footer component
 * Used as fallback when no CMS data is provided
 */

import type { FooterData } from '@/app/types/components';

export const defaultFooterData: FooterData = {
  logo: {
    primary: 'BUILD',
    accent: 'CO'
  },
  description: 'Leading construction company delivering excellence in building, renovation, and infrastructure projects since 1990.',
  contact: {
    address: '123 Construction Ave, Builder City, BC 12345',
    phone: '+1 (234) 567-890',
    email: 'info@construction.com'
  },
  links: {
    company: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Projects', href: '/projects' },
      { label: 'Contact', href: '/contact' }
    ],
    services: [
      { label: 'General Construction', href: '#' },
      { label: 'Building Renovation', href: '#' },
      { label: 'Architecture Design', href: '#' },
      { label: 'Interior Design', href: '#' },
      { label: 'Project Management', href: '#' }
    ]
  },
  socialMedia: [
    { platform: 'Facebook', url: '#' },
    { platform: 'Twitter', url: '#' },
    { platform: 'Instagram', url: '#' },
    { platform: 'LinkedIn', url: '#' }
  ],
  copyright: '© 2024 BuildCo. All rights reserved.'
};
