import FAQItem from './FAQItem';
import styles from '../../styles/components/FAQSection.module.scss';

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  title: string;
  description: string;
  faqs: FAQ[];
  background?: 'white' | 'gray';
}

export default function FAQSection({ title, description, faqs, background = 'gray' }: FAQSectionProps) {
  return (
    <section className={`${styles.faqSection} ${styles[background]}`}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
