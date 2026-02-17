# CTASection Component

Call-to-action section with title, description, and action buttons to drive user engagement.

---

## 📊 Data Structure

```typescript
interface CTAAction {
  text: string;                              // Button text
  href: string;                              // Button link
  variant: 'primary' | 'secondary' | 'outline';  // Button style
  size?: 'base' | 'large';                   // Button size
}

interface CTASectionProps {
  title: string;                             // CTA heading
  description: string;                       // CTA description
  actions: CTAAction[];                      // Array of action buttons
  background?: 'primary' | 'secondary' | 'dark';  // Background style
}
```

---

## ✅ Required Fields

- `title` - Main call-to-action heading
- `description` - Supporting description text
- `actions` - Array of action button objects
  - Each action requires:
    - `text` - Button label
    - `href` - Button destination URL
    - `variant` - Button style variant

---

## 📋 Optional Fields

- `actions[].size` - Button size
  - Options: `'base'` | `'large'`
  - Default: `'large'`

- `background` - Section background style
  - Options: `'primary'` | `'secondary'` | `'dark'`
  - Default: `'secondary'`

---

## 💻 Usage

### With CMS Data

```tsx
import CTASection from '@/components/sections/CTASection';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const ctaData = {
  title: 'Ready to Start Your Project?',
  description: 'Let\'s bring your vision to life',
  actions: [
    {
      text: 'Get Free Quote',
      href: '/contact',
      variant: 'primary',
      size: 'large'
    },
    {
      text: 'View Our Work',
      href: '/projects',
      variant: 'outline',
      size: 'large'
    }
  ],
  background: 'secondary'
};

<ComponentRenderer componentName="CTASection" data={ctaData}>
  <CTASection 
    title={ctaData.title}
    description={ctaData.description}
    actions={ctaData.actions}
    background={ctaData.background}
  />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultCTASectionData } from '@/components/sections/CTASection/defaults';

<CTASection 
  title={defaultCTASectionData.title}
  description={defaultCTASectionData.description}
  actions={defaultCTASectionData.actions}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Ready to Start Your Project?",
  "description": "Let's discuss your construction needs and create something amazing together.",
  "actions": [
    {
      "text": "Get Free Quote",
      "href": "/contact",
      "variant": "primary",
      "size": "large"
    },
    {
      "text": "View Our Work",
      "href": "/projects",
      "variant": "outline",
      "size": "large"
    }
  ],
  "background": "secondary"
}
```

---

## 🎯 Key Features

- **Multiple Actions** - Support for multiple CTA buttons
- **Background Variants** - Primary, secondary, or dark backgrounds
- **Button Styles** - Primary, secondary, or outline button variants
- **Flexible Sizing** - Base or large button sizes
- **Centered Layout** - Content centered for maximum impact
- **Responsive** - Buttons stack on mobile

---

## 🔧 Customization

The CTASection component can be styled through:
- CSS Module: `CTASection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Background variants:
- `primary` - Uses primary brand color
- `secondary` - Uses secondary/accent color (default)
- `dark` - Dark background with light text

---

## 📝 Related Components

- **Button** - Used for action buttons
- Works with standard Button component props

---

## 💡 Usage Tips

1. Limit to 1-2 action buttons for clarity
2. Primary button should be the main action
3. Secondary/outline for alternative actions
4. Keep description concise and compelling
5. Use action-oriented text for buttons
6. Place strategically on pages (end of sections, bottom of pages)

---

## 🎨 Common Patterns

### Single CTA
```tsx
actions: [
  { text: 'Get Started', href: '/contact', variant: 'primary' }
]
```

### Dual CTA (Primary + Secondary)
```tsx
actions: [
  { text: 'Get Quote', href: '/contact', variant: 'primary' },
  { text: 'Learn More', href: '/about', variant: 'outline' }
]
```
