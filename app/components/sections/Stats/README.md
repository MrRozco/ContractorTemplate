# Stats Component

Display statistics in a horizontal grid with large numbers and labels.

---

## 📊 Data Structure

```typescript
interface StatData {
  value: string;              // Statistic value (e.g., "500+", "30")
  label: string;              // Statistic label/description
}

interface StatsProps {
  stats: StatData[];          // Array of statistics
  background?: 'white' | 'gray' | 'dark';  // Background variant
  variant?: 'default' | 'compact';  // Display variant
}
```

---

## ✅ Required Fields

- `stats` - Array of statistic objects
  - Each stat requires:
    - `value` - The number or metric
    - `label` - Description of the metric

---

## 📋 Optional Fields

- `background` - Background color variant
  - Options: `'white'` | `'gray'` | `'dark'`
  - Default: `'gray'`

- `variant` - Display style variant
  - Options: `'default'` | `'compact'`
  - Default: `'default'`

---

## 💻 Usage

### With CMS Data

```tsx
import Stats from '@/components/sections/Stats';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const statsData = {
  stats: [
    { value: '500+', label: 'Projects Completed' },
    { value: '30', label: 'Years Experience' },
    { value: '50+', label: 'Team Members' },
    { value: '100%', label: 'Client Satisfaction' }
  ],
  background: 'dark',
  variant: 'default'
};

<ComponentRenderer componentName="Stats" data={statsData}>
  <Stats stats={statsData.stats} background={statsData.background} />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import Stats from '@/components/sections/Stats';
import { defaultStatsData } from '@/components/sections/Stats/defaults';

<Stats stats={defaultStatsData.stats} background={defaultStatsData.background} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "stats": [
    { "value": "500+", "label": "Projects Completed" },
    { "value": "30", "label": "Years Experience" },
    { "value": "50+", "label": "Team Members" },
    { "value": "100%", "label": "Client Satisfaction" }
  ],
  "background": "dark",
  "variant": "default"
}
```

---

## 🎯 Key Features

- **Responsive Grid** - Evenly distributed statistics
- **Multiple Backgrounds** - White, gray, or dark variants
- **Large Numbers** - Prominent value display
- **Flexible Count** - Support for 2-6 stats
- **Clean Design** - Simple, impactful layout

---

## 🔧 Customization

The Stats component can be styled through:
- CSS Module: `Stats.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 💡 Usage Tips

1. **4 stats ideal** - Works best with 3-4 statistics
2. **Keep labels short** - 2-4 words maximum
3. **Use symbols** - Include +, %, or other symbols in values
4. **Round numbers** - Use easy-to-read numbers
5. **Dark background** - Creates strong visual impact

---

## 📱 Responsive Behavior

- **Desktop**: All stats in one row
- **Tablet**: 2 stats per row
- **Mobile**: Stacks vertically

---

## 🎨 Common Statistics

For construction/landscaping:
- Projects completed
- Years in business
- Team size
- Client satisfaction rate
- Square footage built
- Awards won
- Service areas
- Happy clients
