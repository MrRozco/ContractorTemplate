/**
 * Default data for ContactSection component
 * Used as fallback when no CMS data is provided
 */

import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const defaultContactSectionData = {
  title: 'Get In Touch',
  description: 'Have a project in mind? We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.',
  contactItems: [
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (234) 567-890'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@construction.com'
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Construction Ave, Builder City, BC 12345'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Monday - Friday: 8:00 AM - 6:00 PM'
    }
  ],
  background: 'white' as const
};
