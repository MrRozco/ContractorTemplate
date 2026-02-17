import Hero from '../components/sections/Hero';
import ContactSection from '../components/sections/ContactSection';
import MapSection from '../components/sections/MapSection';
import FAQSection from '../components/sections/FAQSection';
import { hero, contactIntro, contactItems, faqs, mapUrl, faqSection } from '../../data/contact';

export default function Contact() {
  return (
    <div>
      {/* Hero Section */}
      <Hero
        title={hero.title}
        description={hero.description}
        backgroundImage={hero.backgroundImage}
        height="medium"
      />

      {/* Contact Information & Form */}
      <ContactSection
        title={contactIntro.title}
        description={contactIntro.description}
        contactItems={contactItems}
        background="white"
      />

      {/* Map Section */}
      <MapSection mapUrl={mapUrl} />

      {/* FAQ Section */}
      <FAQSection
        title={faqSection.title}
        description={faqSection.description}
        faqs={faqs}
        background="gray"
      />
    </div>
  );
}
