# ContentSection Component

Flexible content section that can display a title, description, custom content, or a grid of info cards.

---

## 📊 Data Structure

```typescript
interface ContentItem {
  icon: any;                  // Lucide icon or custom icon
  title: string;              // Card title
  description: string;        // Card description
}

interface ContentSectionProps {
  title?: string;             // Section title
  description?: string;       // Section description
  content?: ReactNode;        // Custom content
  items?: ContentItem[];      // Array of content items
  background?: 'white' | 'gray';  // Background variant
  columns?: 2 | 3;           // Grid columns for items
}
```

---

## ✅ Required Fields

Either `content` OR `items` must be provided:
- `content` - Custom ReactNode content, OR
- `items` - Array of ContentItem objects

---

## 📋 Optional Fields

- `title` - Section heading
  - Default: None (section header not shown)

- `description` - Section description
  - Default: None

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'white'`

- `columns` - Number of columns for items grid
  - Options: `2` | `3`
  - Default: `3`

---

## 💻 Usage

### With Items Grid

```tsx
import ContentSection from '@/components/sections/ContentSection';
import { Hammer, Shield, Clock } from 'lucide-react';

const contentData = {
  title: 'Why Choose Us',
  description: 'Our commitment to excellence',
  items: [
    {
      icon: Hammer,
      title: 'Expert Craftsmanship',
      description: 'Decades of combined experience'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Highest safety standards'
    }
  ],
  columns: 2,
  background: 'white'
};

<ContentSection 
  title={contentData.title}
  description={contentData.description}
  items={contentData.items}
  columns={contentData.columns}
  background={contentData.background}
/>
```

### With Custom Content

```tsx
<ContentSection 
  title="About Our Services"
  description="What we offer"
  content={
    <div>
      <p>Custom content goes here...</p>
      <ul>
        <li>Service 1</li>
        <li>Service 2</li>
      </ul>
    </div>
  }
  background="gray"
/>
```

### Without Data (Uses Defaults)

```tsx
import { defaultContentSectionData } from '@/components/sections/ContentSection/defaults';

<ContentSection 
  title={defaultContentSectionData.title}
  description={defaultContentSectionData.description}
  items={defaultContentSectionData.items}
  columns={defaultContentSectionData.columns}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure (with items)

```json
{
  "title": "Why Choose Us",
  "description": "Our commitment to excellence",
  "items": [
    {
      "icon": "Hammer",
      "title": "Expert Craftsmanship",
      "description": "Decades of experience"
    },
    {
      "icon": "Shield",
      "title": "Safety First",
      "description": "Highest safety standards"
    },
    {
      "icon": "Clock",
      "title": "On-Time Delivery",
      "description": "Respect your schedule"
    }
  ],
  "background": "white",
  "columns": 3
}
```

---

## 🎯 Key Features

- **Flexible Content** - Use items grid OR custom content
- **Optional Header** - Show/hide title and description
- **Grid Layout** - 2 or 3 column layouts for items
- **Icon Cards** - InfoCard component integration
- **Background Variants** - White or gray backgrounds
- **Responsive** - Adapts to screen size

---

## 🔧 Customization

The ContentSection component can be styled through:
- CSS Module: `ContentSection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Layout options:
- 2-column grid
- 3-column grid
- Custom content (no grid)

---

## 📝 Related Components

- **SectionHeader** - Used for title/description
- **InfoCard** - Used for items display
- Can contain any custom content

---

## 💡 Usage Tips

1. Use `items` for consistent card-based layouts
2. Use `content` for custom, flexible content
3. 3 columns works best with 3, 6, or 9 items
4. 2 columns works best with even numbers of items
5. Include icon names that match Lucide React icons
