/**
 * Default data for Navbar component
 * Used as fallback when no CMS data is provided
 */

import type { NavbarData } from '@/app/types/components';

export const defaultNavbarData: NavbarData = {
  logo: {
    primary: 'BUILD',
    accent: 'CO'
  },
  contact: {
    phone: '+1 (234) 567-890',
    email: 'info@construction.com'
  },
  hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
  menuItems: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ],
  ctaButton: {
    label: 'Get Quote',
    href: '/contact'
  }
};
