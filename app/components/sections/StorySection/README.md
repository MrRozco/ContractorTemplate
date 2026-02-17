# StorySection Component

Two-column storytelling section with text content and image, featuring highlighted text.

---

## 📊 Data Structure

```typescript
interface StorySectionProps {
  title: string;              // Section heading
  highlightWord?: string;     // Word to highlight in title
  paragraphs: string[];       // Array of paragraph text
  image: string;              // Image URL
  imageAlt?: string;          // Image alt text
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `title` - Section heading
- `paragraphs` - Array of paragraph strings (text content)
- `image` - Image URL

---

## 📋 Optional Fields

- `highlightWord` - Word in title to highlight with accent color
  - Default: None (no highlighting)

- `imageAlt` - Alternative text for image
  - Default: `'Story image'`

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'white'`

---

## 💻 Usage

### With CMS Data

```tsx
import StorySection from '@/components/sections/StorySection';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const storyData = {
  title: 'Our Story: Building Dreams Since 1990',
  highlightWord: 'Dreams',
  paragraphs: [
    'Founded over three decades ago...',
    'Throughout our journey...',
    'Today, we\'re proud to serve...'
  ],
  image: 'https://example.com/story-image.jpg',
  imageAlt: 'Our team at work',
  background: 'white'
};

<ComponentRenderer componentName="StorySection" data={storyData}>
  <StorySection {...storyData} />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultStorySectionData } from '@/components/sections/StorySection/defaults';

<StorySection {...defaultStorySectionData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Our Story: Building Dreams Since 1990",
  "highlightWord": "Dreams",
  "paragraphs": [
    "Founded over three decades ago, our company has grown from a small family business...",
    "Throughout our journey, we've remained dedicated to core values...",
    "Today, we're proud to serve our community with passion and expertise."
  ],
  "image": "https://cdn.example.com/about/team-photo.jpg",
  "imageAlt": "Construction team collaboration",
  "background": "white"
}
```

---

## 🎯 Key Features

- **Two-Column Layout** - Text on left, image on right
- **Multiple Paragraphs** - Support for long-form content
- **Highlighted Text** - Accent color for key words in title
- **Scroll Animation** - Image fades in on scroll
- **Responsive** - Stacks vertically on mobile
- **Clean Typography** - Readable paragraph spacing

---

## 🔧 Customization

The StorySection component can be styled through:
- CSS Module: `StorySection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Layout:
- Desktop: Two columns (60% text, 40% image)
- Mobile: Stacked (text first, then image)

---

## 💡 Usage Tips

1. **Keep it scannable** - 2-4 paragraphs ideal
2. **Highlight key words** - Use highlightWord for brand terms
3. **Tell a story** - Past, present, future structure works well
4. **Quality image** - Use high-res (min 800px wide)
5. **Alt text** - Describe image for accessibility
6. **Paragraph length** - 3-5 sentences per paragraph

---

## 📝 Content Structure Suggestions

### Company History
```
Paragraph 1: Foundation and early days
Paragraph 2: Growth and evolution
Paragraph 3: Present day and future vision
```

### About Us
```
Paragraph 1: Who we are and what we do
Paragraph 2: Our values and approach
Paragraph 3: Why choose us
```

### Mission Statement
```
Paragraph 1: Our mission
Paragraph 2: How we achieve it
Paragraph 3: Impact and commitment
```

---

## 📱 Responsive Behavior

- **Desktop** (>768px): Two columns side-by-side
- **Tablet/Mobile** (<768px): Stacked (text first, image below)

---

## 🎨 Animation

- Image has intersection observer animation
- Fades in when scrolled into view
- Smooth, professional effect
- Only animates once per page load

---

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy (h2 for title)
- Paragraph elements for text
- Alt text for images
- High contrast for readability
- No animation for reduced-motion preference

---

## 🎨 Common Use Cases

Perfect for:
- About page company history
- Founder's story
- Company values and mission
- Team introduction
- Brand story
- Process explanation

---

## 🔄 Variations

While the component is image-right by default, you can create variations by:
- Using different background colors
- Adjusting image aspect ratio in CSS
- Adding multiple StorySection instances with alternating layouts
- Combining with other sections for rich storytelling
