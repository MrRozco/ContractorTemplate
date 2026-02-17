# ServiceCard Component

Card component for displaying services with icon, title, description, and "Read More" link.

---

## 📊 Data Structure

```typescript
interface ServiceCardProps {
  icon: React.ReactNode;      // Icon element (Lucide or custom)
  title: string;              // Service name
  description: string;        // Service description
  link?: string;              // Optional link to service page
}
```

---

## ✅ Required Fields

- `icon` - Icon component or element
- `title` - Service name
- `description` - Service description

---

## 📋 Optional Fields

- `link` - URL to service detail page
  - Default: `'#'`

---

## 💻 Usage

### Basic Usage

```tsx
import ServiceCard from '@/components/ui/ServiceCard';
import { Hammer } from 'lucide-react';

<ServiceCard 
  icon={<Hammer />}
  title="General Construction"
  description="Complete building services from foundation to finish"
  link="/services/construction"
/>
```

### Multiple Cards in Grid

```tsx
import { Hammer, Home, Wrench } from 'lucide-react';

const services = [
  {
    icon: <Hammer />,
    title: 'General Construction',
    description: 'Complete building services...',
    link: '/services/construction'
  },
  {
    icon: <Home />,
    title: 'Renovations',
    description: 'Transform existing spaces...',
    link: '/services/renovations'
  },
  {
    icon: <Wrench />,
    title: 'Maintenance',
    description: 'Ongoing property care...',
    link: '/services/maintenance'
  }
];

<div className="services-grid">
  {services.map((service, index) => (
    <ServiceCard key={index} {...service} />
  ))}
</div>
```

### In ServicesGrid Section

```tsx
// ServiceCard is used within ServicesGrid
import ServicesGrid from '@/components/sections/ServicesGrid';

<ServicesGrid {...servicesGridData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "icon": "Hammer",
  "title": "General Construction",
  "description": "Complete building services from foundation to finish, delivering quality projects.",
  "link": "/services/construction"
}
```

**Note:** Icon names need to be mapped to actual React components (Lucide icons or custom SVGs).

---

## 🎯 Key Features

- **Icon Display** - Prominent icon at top of card
- **Read More Link** - Arrow link to service details
- **Hover Effects** - Interactive card animations
- **Flexible Icons** - Supports Lucide or custom icons
- **Responsive** - Works in various grid layouts
- **Clean Design** - Professional service presentation

---

## 🔧 Customization

The ServiceCard component can be styled through:
- CSS Module: `ServiceCard.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.card` - Card wrapper
- `.card__iconWrapper` - Icon container
- `.card__title` - Service title (h3)
- `.card__description` - Description text
- `.card__link` - "Read More" link

---

## 💡 Usage Tips

1. **Choose meaningful icons** - Match icon to service
2. **Keep titles short** - 2-4 words
3. **Brief descriptions** - 1-2 sentences (20-30 words)
4. **Add links** - Link to detailed service pages
5. **Consistent style** - Use same icon style throughout

---

## 🎨 Common Services

### Construction Services
```tsx
{
  icon: <Hammer />,
  title: 'General Construction',
  description: 'Full-service building...'
}
```

### Renovation Services
```tsx
{
  icon: <Home />,
  title: 'Renovations',
  description: 'Transform your space...'
}
```

### Design Services
```tsx
{
  icon: <PenTool />,
  title: 'Interior Design',
  description: 'Create beautiful spaces...'
}
```

### Maintenance Services
```tsx
{
  icon: <Wrench />,
  title: 'Maintenance',
  description: 'Ongoing property care...'
}
```

---

## 📋 Recommended Icons

### Construction
- `Hammer` - General construction
- `HardHat` - Safety, workers
- `Building` - Commercial building
- `Home` - Residential construction

### Renovation
- `Wrench` - Repairs
- `Paintbrush` - Finishing
- `Scissors` - Remodeling
- `Repeat` - Restoration

### Design
- `PenTool` - Design services
- `Palette` - Interior design
- `Layout` - Planning
- `Ruler` - Architecture

### Landscaping
- `Leaf` - Landscaping
- `Flower` - Gardens
- `TreePine` - Trees
- `Droplets` - Irrigation

---

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy (h3)
- Descriptive link text
- Icon + text for clarity
- High contrast
- Keyboard navigable link

---

## 📱 Responsive Behavior

- **Desktop**: Part of 3-column grid
- **Tablet**: 2-column grid
- **Mobile**: Single column (stacked)

---

## 🎨 Visual States

### Default
- White or light background
- Icon in primary color
- Standard text colors

### Hover
- Slight elevation/shadow
- Icon color change
- Link underline
- Smooth transitions

---

## 🔗 Linking

The "Read More" link includes:
- Text: "Read More"
- Arrow icon (SVG)
- Links to service detail page

To customize link text, modify the component.

---

## 🔄 Integration Patterns

### With ServicesGrid
```tsx
<ServicesGrid 
  title="Our Services"
  services={servicesData}
  columns={3}
/>
```

### Standalone Grid
```tsx
<div className="grid grid-cols-3 gap-6">
  {services.map((service, i) => (
    <ServiceCard key={i} {...service} />
  ))}
</div>
```

---

## 🚀 Enhancement Ideas

1. **Featured Badge** - Highlight popular services
2. **Pricing** - Add pricing information
3. **CTA Button** - Replace link with button
4. **Icon Animation** - Animate icon on hover
5. **Collapsible** - Expand for more details
6. **Video/Image** - Add service photo
7. **Rating/Reviews** - Show service ratings
8. **Duration** - Estimated project timeline

---

## 📏 Content Length Guidelines

**Title:**
- 2-4 words
- Clear, specific service name
- Use title case

**Description:**
- 15-30 words
- 1-2 sentences
- Focus on key benefit
- Avoid jargon

**Examples:**
- ✅ "Complete building services from foundation to finish"
- ❌ "We do construction stuff and other things related to buildings"
