# FeatureList Component

Grid display of features with icons, titles, and descriptions.

---

## 📊 Data Structure

```typescript
interface Feature {
  icon: LucideIcon;           // Icon component from lucide-react
  title: string;              // Feature title
  description: string;        // Feature description
}

interface FeatureListProps {
  features: Feature[];        // Array of features
  columns?: 2 | 3;           // Grid columns
}
```

---

## ✅ Required Fields

- `features` - Array of feature objects
  - Each feature requires:
    - `icon` - Lucide icon component
    - `title` - Feature heading
    - `description` - Feature description text

---

## 📋 Optional Fields

- `columns` - Number of grid columns
  - Options: `2` | `3`
  - Default: `3`

---

## 💻 Usage

### With CMS Data

```tsx
import FeatureList from '@/components/sections/FeatureList';
import { Hammer, Users, Award } from 'lucide-react';

const features = [
  {
    icon: Hammer,
    title: 'Expert Craftsmanship',
    description: 'Superior quality with attention to detail'
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'Professional contractors committed to excellence'
  },
  {
    icon: Award,
    title: 'Award-Winning',
    description: 'Recognized for outstanding quality'
  }
];

<FeatureList features={features} columns={3} />
```

### Without Data (Uses Defaults)

```tsx
import { defaultFeatureListData } from '@/components/sections/FeatureList/defaults';

<FeatureList 
  features={defaultFeatureListData.features}
  columns={defaultFeatureListData.columns}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "features": [
    {
      "icon": "Hammer",
      "title": "Expert Craftsmanship",
      "description": "Our skilled team delivers superior quality with attention to every detail."
    },
    {
      "icon": "Users",
      "title": "Dedicated Team",
      "description": "Professional contractors committed to excellence."
    },
    {
      "icon": "Award",
      "title": "Award-Winning",
      "description": "Recognized for outstanding quality and innovation."
    }
  ],
  "columns": 3
}
```

**Note:** Icon names need to be mapped to actual Lucide React components using an icon mapper utility.

---

## 🎯 Key Features

- **Icon-Based Design** - Visual icons for quick recognition
- **Flexible Grid** - 2 or 3 column layouts
- **Responsive** - Adapts to mobile (stacks vertically)
- **Clean Layout** - Icon, title, description hierarchy
- **Customizable** - Easy to modify icons and content

---

## 🔧 Customization

The FeatureList component can be styled through:
- CSS Module: `FeatureList.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Grid configurations:
- 2 columns: Better for longer descriptions
- 3 columns: Better for concise features

---

## 💡 Usage Tips

1. **Use 3, 6, or 9 features** for 3-column layout
2. **Use even numbers** for 2-column layout
3. **Keep descriptions brief** - 1-2 sentences
4. **Choose relevant icons** - Match icon to feature meaning
5. **Maintain consistency** - Similar length descriptions

---

## 🎨 Common Feature Types

For construction/landscaping:
- Quality & craftsmanship
- Team expertise
- Certifications & awards
- Timeliness
- Safety & insurance
- Experience & track record
- Customer service
- Innovation

---

## 📱 Responsive Behavior

- **Desktop** (>768px): 2 or 3 columns
- **Tablet** (481-768px): 2 columns
- **Mobile** (<480px): 1 column (stacked)

---

## ♿ Accessibility

- Semantic HTML structure
- Icon + text for clarity
- High contrast for readability
- Screen reader friendly
