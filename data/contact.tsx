import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const hero = {
  title: 'Contact Us',
  description: 'Get in touch with us for your next project',
  backgroundImage: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920'
};

export const contactIntro = {
  title: 'Get In Touch',
  description: "We'd love to hear from you. Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions."
};

export const contactItems = [
  {
    icon: MapPin,
    title: 'Address',
    content: (
      <>
        123 Construction Ave<br />
        Building City, ST 12345
      </>
    ),
  },
  {
    icon: Phone,
    title: 'Phone',
    content: (
      <>
        <a href="tel:+1234567890">+1 (234) 567-890</a><br />
        <a href="tel:+1234567891">+1 (234) 567-891</a>
      </>
    ),
  },
  {
    icon: Mail,
    title: 'Email',
    content: (
      <>
        <a href="mailto:info@construction.com">info@construction.com</a><br />
        <a href="mailto:support@construction.com">support@construction.com</a>
      </>
    ),
  },
  {
    icon: Clock,
    title: 'Business Hours',
    content: (
      <>
        Mon - Fri: 8:00 AM - 6:00 PM<br />
        Sat: 9:00 AM - 4:00 PM<br />
        Sun: Closed
      </>
    ),
  },
];

export const faqs = [
  {
    question: 'How do I get a quote for my project?',
    answer: "Simply fill out the contact form above or give us a call. We'll schedule a consultation to discuss your project requirements and provide a detailed quote.",
  },
  {
    question: 'What areas do you serve?',
    answer: 'We serve the entire metropolitan area and surrounding regions. Contact us to confirm if your location is within our service area.',
  },
  {
    question: 'How long does a typical project take?',
    answer: "Project timelines vary based on scope and complexity. During our initial consultation, we'll provide a detailed timeline specific to your project.",
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Yes, we are fully licensed, bonded, and insured. We maintain all necessary certifications and insurance coverage for your protection.',
  },
  {
    question: 'Do you offer warranties on your work?',
    answer: 'Absolutely! We stand behind our work with comprehensive warranties. Specific warranty terms vary by project type and will be detailed in your contract.',
  },
];

export const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648718453!2d-73.98784368459395!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus';

export const faqSection = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about our services'
};
