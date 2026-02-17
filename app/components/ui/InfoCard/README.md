# InfoCard Component

Card component displaying an icon, title, and description.

---

## 📊 Data Structure

```typescript
interface InfoCardProps {
  icon: LucideIcon;           // Icon component from lucide-react
  title: string;              // Card title
  description: string;        // Card description
}
```

---

## ✅ Required Fields

- `icon` - Lucide React icon component
- `title` - Card heading
- `description` - Card description text

---

## 📋 Optional Fields

None - all fields are required.

---

## 💻 Usage

### Basic Usage

```tsx
import InfoCard from '@/components/ui/InfoCard';
import { Hammer } from 'lucide-react';

<InfoCard 
  icon={Hammer}
  title="Expert Craftsmanship"
  description="Our skilled team delivers superior quality..."
/>
```

### Multiple Cards in Grid

```tsx
import { Hammer, Shield, Clock } from 'lucide-react';

const features = [
  {
    icon: Hammer,
    title: 'Expert Craftsmanship',
    description: 'Superior quality work'
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'Highest safety standards'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'Projects completed on schedule'
  }
];

<div className="grid">
  {features.map((feature, index) => (
    <InfoCard key={index} {...feature} />
  ))}
</div>
```

### In ContentSection

```tsx
// InfoCard is used within ContentSection
import ContentSection from '@/components/sections/ContentSection';

<ContentSection {...contentSectionData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "icon": "Hammer",
  "title": "Expert Craftsmanship",
  "description": "Our skilled team delivers superior quality with attention to every detail."
}
```

**Note:** Icon names need to be mapped to actual Lucide React components using an icon mapper utility.

---

## 🎯 Key Features

- **Icon-Based Design** - Visual icon for quick recognition
- **Clean Layout** - Icon, title, description hierarchy
- **Flexible** - Works in grids or standalone
- **Responsive** - Adapts to container size
- **Customizable** - Easy to style

---

## 🔧 Customization

The InfoCard component can be styled through:
- CSS Module: `InfoCard.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Default structure:
- Icon box (circular or square)
- Title (h3)
- Description (paragraph)

---

## 💡 Usage Tips

1. **Choose meaningful icons** - Match icon to content
2. **Keep titles short** - 2-4 words ideal
3. **Brief descriptions** - 1-2 sentences
4. **Use in grids** - Works best with 2-3 cards per row
5. **Consistent length** - Similar description lengths look better

---

## 🎨 Common Use Cases

### Features/Benefits
```tsx
<InfoCard 
  icon={CheckCircle}
  title="Quality Guaranteed"
  description="We stand behind our work..."
/>
```

### Services
```tsx
<InfoCard 
  icon={Hammer}
  title="Construction"
  description="Full-service building..."
/>
```

### Values
```tsx
<InfoCard 
  icon={Heart}
  title="Customer Focused"
  description="Your satisfaction is our priority..."
/>
```

### Process Steps
```tsx
<InfoCard 
  icon={Calendar}
  title="Step 1: Planning"
  description="We start with detailed planning..."
/>
```

---

## 📋 Recommended Icons

### Construction/Building
- `Hammer` - Building, construction
- `Wrench` - Repairs, maintenance
- `HardHat` - Safety, workers
- `Home` - Residential projects
- `Building` - Commercial projects

### Quality/Service
- `Award` - Excellence, awards
- `Shield` - Protection, insurance
- `CheckCircle` - Verification, quality
- `Star` - Premium, top-rated
- `Target` - Precision, accuracy

### Time/Process
- `Clock` - Timeliness, scheduling
- `Calendar` - Planning, milestones
- `TrendingUp` - Growth, progress
- `Zap` - Speed, efficiency

### People/Team
- `Users` - Team, collaboration
- `Heart` - Care, dedication
- `Smile` - Satisfaction, happiness
- `Handshake` - Partnership, trust

---

## ♿ Accessibility

- Semantic HTML structure
- Icon + text for clarity
- Proper heading hierarchy (h3 for title)
- High contrast for readability
- No icon-only content

---

## 📱 Responsive Behavior

- **Desktop**: Part of grid layout
- **Mobile**: Stacks vertically in single column
- Icon size adjusts with viewport

---

## 🎨 Layout Patterns

### 3-Column Grid
```tsx
<div className="grid grid-cols-3">
  <InfoCard {...data1} />
  <InfoCard {...data2} />
  <InfoCard {...data3} />
</div>
```

### 2-Column Grid
```tsx
<div className="grid grid-cols-2">
  <InfoCard {...data1} />
  <InfoCard {...data2} />
</div>
```

### Single Column
```tsx
<div className="space-y-4">
  <InfoCard {...data1} />
  <InfoCard {...data2} />
</div>
```

---

## 🔗 Related Components

- **ContentSection** - Uses InfoCard in grid
- **FeatureList** - Similar pattern with features
- Used throughout sections for benefits, features, services
