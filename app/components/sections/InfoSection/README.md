# InfoSection Component

Two-column section with text content and features on one side, and an image on the other.

---

## 📊 Data Structure

```typescript
interface Feature {
  icon: LucideIcon;           // Icon component from lucide-react
  title: string;              // Feature title
  description: string;        // Feature description
}

interface InfoSectionProps {
  title: string;              // Section heading
  highlightWord?: string;     // Word to highlight in title
  description: string;        // Description text
  features: Feature[];        // Array of features
  image: string;              // Image URL
  imageAlt?: string;          // Image alt text
  buttonText: string;         // CTA button text
  buttonHref: string;         // CTA button link
  buttonIcon?: ReactNode;     // Optional button icon
  reverse?: boolean;          // Reverse layout (image on left)
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `title` - Section heading
- `description` - Main description text
- `features` - Array of feature objects
  - Each feature requires:
    - `icon` - Lucide icon component
    - `title` - Feature heading
    - `description` - Feature description
- `image` - Image URL
- `buttonText` - CTA button label
- `buttonHref` - CTA button destination

---

## 📋 Optional Fields

- `highlightWord` - Word in title to highlight with accent color
  - Default: None (no highlighting)

- `imageAlt` - Alternative text for image
  - Default: `'Section image'`

- `buttonIcon` - Icon to display in button
  - Default: None

- `reverse` - Swap image and content positions
  - `true` - Image on left, content on right
  - `false` - Content on left, image on right (default)

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'gray'`

---

## 💻 Usage

### With CMS Data

```tsx
import InfoSection from '@/components/sections/InfoSection';
import { Hammer, Award, Users, ArrowRight } from 'lucide-react';

const infoData = {
  title: 'Building Excellence Since 1990',
  highlightWord: 'Excellence',
  description: 'We deliver exceptional construction results...',
  features: [
    {
      icon: Hammer,
      title: 'Expert Craftsmanship',
      description: 'Skilled professionals'
    },
    {
      icon: Award,
      title: 'Award-Winning',
      description: 'Recognized for excellence'
    }
  ],
  image: 'https://example.com/image.jpg',
  imageAlt: 'Construction site',
  buttonText: 'Learn More',
  buttonHref: '/about',
  buttonIcon: <ArrowRight />,
  reverse: false,
  background: 'gray'
};

<InfoSection {...infoData} />
```

### Without Data (Uses Defaults)

```tsx
import { defaultInfoSectionData } from '@/components/sections/InfoSection/defaults';

<InfoSection {...defaultInfoSectionData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Building Excellence Since 1990",
  "highlightWord": "Excellence",
  "description": "We are a full-service construction company...",
  "features": [
    {
      "icon": "Hammer",
      "title": "Expert Craftsmanship",
      "description": "Skilled professionals with decades of experience"
    },
    {
      "icon": "Award",
      "title": "Award-Winning Projects",
      "description": "Recognized for excellence"
    }
  ],
  "image": "https://cdn.example.com/construction-team.jpg",
  "imageAlt": "Construction team at work",
  "buttonText": "Learn More About Us",
  "buttonHref": "/about",
  "reverse": false,
  "background": "gray"
}
```

**Note:** Icons need to be mapped from strings to Lucide React components.

---

## 🎯 Key Features

- **Two-Column Layout** - Text and image side-by-side
- **Feature List** - Icon-based features with descriptions
- **Reversible Layout** - Image can be on left or right
- **Highlighted Text** - Accent color for key words in title
- **CTA Button** - Prominent call-to-action
- **Scroll Animation** - Image fades in on scroll
- **Responsive** - Stacks vertically on mobile

---

## 🔧 Customization

The InfoSection component can be styled through:
- CSS Module: `InfoSection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Layout options:
- Standard: Content left, image right
- Reverse: Image left, content right

---

## 💡 Usage Tips

1. **Limit features** - 3-4 features work best
2. **Highlight key words** - Use highlightWord for emphasis
3. **Quality images** - Use high-res (min 800px wide)
4. **Alternate layouts** - Use reverse on different sections
5. **Keep descriptions concise** - 2-3 sentences

---

## 📱 Responsive Behavior

- **Desktop** (>768px): Two columns side-by-side
- **Tablet/Mobile** (<768px): Stacked (content first, then image)

---

## 🎨 Animation

- Image has intersection observer animation
- Fades in when scrolled into view
- Smooth, professional effect

---

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Keyboard navigable button
- High contrast for readability
