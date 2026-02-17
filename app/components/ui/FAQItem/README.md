# FAQItem Component

Individual FAQ item displaying a question and answer pair.

---

## 📊 Data Structure

```typescript
interface FAQItemProps {
  question: string;           // Question text
  answer: string;             // Answer text
}
```

---

## ✅ Required Fields

- `question` - The question text
- `answer` - The answer text

---

## 📋 Optional Fields

None - both question and answer are required.

---

## 💻 Usage

### Basic Usage

```tsx
import FAQItem from '@/components/ui/FAQItem';

<FAQItem 
  question="How long does a project take?"
  answer="Project timelines vary based on scope..."
/>
```

### Multiple Items

```tsx
const faqs = [
  { question: 'Q1?', answer: 'A1' },
  { question: 'Q2?', answer: 'A2' }
];

{faqs.map((faq, index) => (
  <FAQItem key={index} {...faq} />
))}
```

### In FAQSection

```tsx
// FAQItem is used within FAQSection
import FAQSection from '@/components/sections/FAQSection';

<FAQSection {...faqSectionData} />
```

---

## 🎯 Key Features

- **Simple Layout** - Question and answer display
- **Clean Typography** - Clear hierarchy
- **Semantic HTML** - Proper heading structure
- **Responsive** - Works on all screen sizes

---

## 🔧 Customization

The FAQItem component can be styled through:
- CSS Module: `FAQItem.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Default styling:
- Question: Heading (h3)
- Answer: Paragraph

---

## 💡 Usage Tips

1. **Clear questions** - Make questions specific and direct
2. **Concise answers** - 2-4 sentences ideal
3. **Plain language** - Avoid jargon
4. **Action-oriented** - End with next steps when appropriate

---

## 🎨 Content Guidelines

### Good Questions
- "How long does a typical project take?"
- "Do you provide free estimates?"
- "Are you licensed and insured?"

### Good Answers
- Start with direct answer
- Provide context or details
- Include relevant qualifications
- Mention next steps if applicable

---

## ♿ Accessibility

- Semantic HTML (h3 for question, p for answer)
- Proper heading hierarchy
- High contrast text
- Readable font sizes

---

## 🔄 Enhancement Options

### Current Implementation
Simple static display of question/answer.

### Potential Enhancements

1. **Accordion Style**
   - Collapsible answers
   - Click to expand/collapse
   - Icon indicator

2. **Search/Filter**
   - Filter FAQs by keyword
   - Category tabs

3. **Rich Content**
   - Support for HTML in answers
   - Links, lists, formatting

---

## 📝 Example Usage in FAQSection

```tsx
// FAQSection.tsx
{faqs.map((faq, index) => (
  <FAQItem 
    key={index}
    question={faq.question}
    answer={faq.answer}
  />
))}
```

---

## 🎨 Styling

Default styles include:
- Question: Bold, larger font
- Answer: Regular weight, readable line height
- Spacing between items
- Bottom border for separation

---

## 📱 Responsive

- Same layout on all screen sizes
- Text scales appropriately
- Maintains readability on mobile
