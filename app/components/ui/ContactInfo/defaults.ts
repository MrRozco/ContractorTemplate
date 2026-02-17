/**
 * Default data for ContactInfo component
 * Used as fallback when no CMS data is provided
 */

import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const defaultContactInfoData = {
  items: [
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
      content: 'Monday - Friday: 8:00 AM - 6:00 PM, Saturday: 9:00 AM - 4:00 PM'
    }
  ]
};
