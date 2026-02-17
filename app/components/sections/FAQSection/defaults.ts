/**
 * Default data for FAQSection component
 * Used as fallback when no CMS data is provided
 */

export const defaultFAQSectionData = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about our construction services and processes.',
  faqs: [
    {
      question: 'How long does a typical construction project take?',
      answer: 'Project timelines vary based on scope and complexity. A small renovation might take 2-4 weeks, while larger builds can take 3-6 months or more. We provide detailed timelines during the planning phase.'
    },
    {
      question: 'Do you provide free estimates?',
      answer: 'Yes! We offer free, no-obligation estimates for all projects. Contact us to schedule a consultation where we\'ll assess your needs and provide a detailed quote.'
    },
    {
      question: 'Are you licensed and insured?',
      answer: 'Absolutely. We maintain all necessary licenses, certifications, and comprehensive insurance coverage to protect both our team and your property throughout the construction process.'
    },
    {
      question: 'What areas do you serve?',
      answer: 'We primarily serve the greater metropolitan area and surrounding regions within a 50-mile radius. Contact us to confirm if we service your location.'
    },
    {
      question: 'Can you help with permits and inspections?',
      answer: 'Yes, we handle all necessary permits and coordinate inspections as part of our comprehensive project management services, ensuring compliance with local building codes.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept various payment methods including checks, bank transfers, and major credit cards. Payment schedules are typically structured in phases based on project milestones.'
    }
  ],
  background: 'gray' as const
};
