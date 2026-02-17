# FAQSection Component

Frequently Asked Questions section displaying a list of questions and answers.

---

## 📊 Data Structure

```typescript
interface FAQ {
  question: string;           // Question text
  answer: string;             // Answer text
}

interface FAQSectionProps {
  title: string;              // Section title
  description: string;        // Section description
  faqs: FAQ[];               // Array of FAQ items
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `title` - Section heading
- `description` - Section description
- `faqs` - Array of FAQ objects
  - Each FAQ requires:
    - `question` - The question text
    - `answer` - The answer text

---

## 📋 Optional Fields

- `background` - Background color variant
  - Options: `'white'` | `'gray'`
  - Default: `'gray'`

---

## 💻 Usage

### With CMS Data

```tsx
import FAQSection from '@/components/sections/FAQSection';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const faqData = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions',
  faqs: [
    {
      question: 'How long does a project take?',
      answer: 'Project timelines vary based on scope...'
    },
    {
      question: 'Do you provide free estimates?',
      answer: 'Yes! We offer free, no-obligation estimates.'
    }
  ],
  background: 'gray'
};

<ComponentRenderer componentName="FAQSection" data={faqData}>
  <FAQSection 
    title={faqData.title}
    description={faqData.description}
    faqs={faqData.faqs}
    background={faqData.background}
  />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultFAQSectionData } from '@/components/sections/FAQSection/defaults';

<FAQSection 
  title={defaultFAQSectionData.title}
  description={defaultFAQSectionData.description}
  faqs={defaultFAQSectionData.faqs}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Frequently Asked Questions",
  "description": "Find answers to common questions about our services",
  "faqs": [
    {
      "question": "How long does a typical construction project take?",
      "answer": "Project timelines vary based on scope and complexity. Small renovations take 2-4 weeks, while larger builds can take 3-6 months."
    },
    {
      "question": "Do you provide free estimates?",
      "answer": "Yes! We offer free, no-obligation estimates for all projects."
    },
    {
      "question": "Are you licensed and insured?",
      "answer": "Absolutely. We maintain all necessary licenses and comprehensive insurance coverage."
    }
  ],
  "background": "gray"
}
```

---

## 🎯 Key Features

- **Clean Layout** - Question and answer pairs in a list
- **Scannable** - Easy to read and navigate
- **Expandable Design** - Can add accordion functionality
- **SEO Friendly** - Structured FAQ content
- **Background Variants** - White or gray backgrounds
- **Responsive** - Works on all screen sizes

---

## 🔧 Customization

The FAQSection component can be styled through:
- CSS Module: `FAQSection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Current implementation:
- Simple question/answer pairs
- No accordion/collapse (can be added if needed)
- Clear visual hierarchy

---

## 📝 Related Components

- **FAQItem** - Individual FAQ item component
- **SectionHeader** - Used for title/description

---

## 💡 Usage Tips

1. **Order by Importance** - Put most common questions first
2. **Keep Answers Concise** - 2-3 sentences ideal
3. **Use Clear Language** - Avoid jargon
4. **6-10 Questions** - Optimal number for readability
5. **Group by Topic** - Consider multiple FAQ sections for different topics
6. **Update Regularly** - Keep answers current

---

## 🎨 Common Categories

For construction/landscaping sites:
- Project timelines and processes
- Pricing and estimates
- Licensing and insurance
- Service areas
- Permits and regulations
- Payment terms
- Warranty information
- Communication and updates

---

## ♿ Accessibility

- Semantic HTML structure
- Clear heading hierarchy
- Readable text contrast
- Keyboard navigable (when accordion added)
