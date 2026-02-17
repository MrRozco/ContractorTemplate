/**
 * Default data for CTASection component
 * Used as fallback when no CMS data is provided
 */

export const defaultCTASectionData = {
  title: 'Ready to Start Your Project?',
  description: 'Let\'s discuss your construction needs and create something amazing together. Our team is ready to bring your vision to life.',
  actions: [
    {
      text: 'Get Free Quote',
      href: '/contact',
      variant: 'primary' as const,
      size: 'large' as const
    },
    {
      text: 'View Our Work',
      href: '/projects',
      variant: 'outline' as const,
      size: 'large' as const
    }
  ],
  background: 'secondary' as const
};
