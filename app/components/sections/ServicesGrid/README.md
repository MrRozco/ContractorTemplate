# ServicesGrid Component

Grid display of service cards with icons, titles, and descriptions.

---

## 📊 Data Structure

```typescript
interface ServiceData {
  icon: LucideIcon | ReactNode;  // Icon component
  title: string;                 // Service name
  description: string;           // Service description
  link?: string;                 // Optional link to service page
}

interface ServicesGridProps {
  title?: string;                // Section title
  description?: string;          // Section description
  services: ServiceData[];       // Array of services
  background?: 'white' | 'gray'; // Background variant
  columns?: 2 | 3;              // Grid columns
}
```

---

## ✅ Required Fields

- `services` - Array of service objects
  - Each service requires:
    - `icon` - Lucide icon or custom icon
    - `title` - Service name
    - `description` - Service description

---

## 📋 Optional Fields

- `title` - Section heading
  - Default: None (no header shown)

- `description` - Section description
  - Default: None

- `link` - Link to service detail page
  - Default: `'#'`

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'white'`

- `columns` - Number of grid columns
  - Options: `2` | `3`
  - Default: `3`

---

## 💻 Usage

### With CMS Data

```tsx
import ServicesGrid from '@/components/sections/ServicesGrid';
import { Hammer, Home, Wrench } from 'lucide-react';

const servicesData = {
  title: 'Our Services',
  description: 'Comprehensive construction solutions',
  services: [
    {
      icon: Hammer,
      title: 'General Construction',
      description: 'Complete building services',
      link: '/services/construction'
    },
    {
      icon: Home,
      title: 'Renovations',
      description: 'Transform your space',
      link: '/services/renovations'
    }
  ],
  background: 'white',
  columns: 3
};

<ServicesGrid {...servicesData} />
```

### Without Data (Uses Defaults)

```tsx
import ServicesGrid from '@/components/sections/ServicesGrid';
import { defaultServicesGridData } from '@/components/sections/ServicesGrid/defaults';

<ServicesGrid {...defaultServicesGridData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Our Services",
  "description": "Comprehensive construction solutions for every need",
  "services": [
    {
      "icon": "Hammer",
      "title": "General Construction",
      "description": "Complete building services from foundation to finish",
      "link": "/services/construction"
    },
    {
      "icon": "Home",
      "title": "Renovations",
      "description": "Transform and modernize existing spaces",
      "link": "/services/renovations"
    }
  ],
  "background": "white",
  "columns": 3
}
```

---

## 🎯 Key Features

- **Icon-Based Cards** - Visual service identification
- **Responsive Grid** - 2 or 3 column layouts
- **Optional Links** - Link to service detail pages
- **Clean Design** - Professional service presentation
- **Flexible Count** - Support for any number of services

---

## 🔧 Customization

The ServicesGrid component can be styled through:
- CSS Module: `ServicesGrid.module.scss`
- Uses ServiceCard component
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 💡 Usage Tips

1. **3, 6, or 9 services** - Works best in multiples of 3
2. **Even numbers** - For 2-column layout
3. **Keep descriptions brief** - 1-2 sentences
4. **Choose relevant icons** - Match icon to service
5. **Add links** - For detailed service pages

---

## 📱 Responsive Behavior

- **Desktop**: 3 or 2 columns as specified
- **Tablet**: 2 columns
- **Mobile**: 1 column (stacked)

---

## 🎨 Common Services

For construction/landscaping:
- General Construction
- Renovations
- Commercial Building
- Residential Construction
- Project Management
- Design Services
- Landscaping
- Interior Design
