# FilterButtons Component

Interactive button group for filtering content by category.

---

## 📊 Data Structure

```typescript
interface FilterButton {
  label: string;              // Display text
  value: string;              // Filter value/ID
}

interface FilterButtonsProps {
  filters: FilterButton[];    // Array of filter options
  activeFilter: string;       // Currently active filter value
  onFilterChange: (filter: string) => void;  // Filter change handler
}
```

---

## ✅ Required Fields

- `filters` - Array of filter button objects
  - Each filter requires:
    - `label` - Display text for the button
    - `value` - Unique identifier for the filter
- `activeFilter` - Currently selected filter value
- `onFilterChange` - Callback function when filter changes

---

## 📋 Optional Fields

None - all fields are required for proper functionality.

---

## 💻 Usage

### With State Management

```tsx
'use client';
import { useState } from 'react';
import FilterButtons from '@/components/ui/FilterButtons';

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' }
  ];
  
  return (
    <FilterButtons
      filters={filters}
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
    />
  );
}
```

### In FilterSection

```tsx
// FilterButtons is used within FilterSection
import FilterSection from '@/components/sections/FilterSection';

<FilterSection {...filterSectionData} />
```

---

## 🎯 Key Features

- **Interactive** - Click to change filter
- **Active State** - Visual indicator of selected filter
- **Flexible** - Any number of filter options
- **Responsive** - Wraps on smaller screens
- **Accessible** - Keyboard navigable

---

## 🔧 Customization

The FilterButtons component can be styled through:
- CSS Module: `FilterButtons.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.filterContainer` - Button group wrapper
- `.filterButton` - Individual filter button
- `.filterButton.active` - Active filter button

---

## 💡 Usage Tips

1. **Include 'All' option** - Let users view unfiltered content
2. **Keep labels short** - 1-2 words ideal
3. **5-7 filters max** - Too many becomes overwhelming
4. **Logical order** - All first, then by importance or alphabetically
5. **Consistent values** - Match values to data categories

---

## 🎨 Common Filter Sets

### Project Categories
```tsx
[
  { label: 'All Projects', value: 'all' },
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Industrial', value: 'industrial' }
]
```

### Service Types
```tsx
[
  { label: 'All Services', value: 'all' },
  { label: 'Construction', value: 'construction' },
  { label: 'Renovation', value: 'renovation' },
  { label: 'Design', value: 'design' }
]
```

### Location Filters
```tsx
[
  { label: 'All Locations', value: 'all' },
  { label: 'North', value: 'north' },
  { label: 'South', value: 'south' },
  { label: 'East', value: 'east' },
  { label: 'West', value: 'west' }
]
```

---

## ⚠️ Important Notes

- Requires `'use client'` directive in parent component
- Must manage state in parent component
- `onFilterChange` receives the filter value (string)
- Active state is controlled by `activeFilter` prop

---

## 🔄 Integration Pattern

```tsx
'use client';
import { useState } from 'react';
import FilterButtons from '@/components/ui/FilterButtons';
import ProjectCard from '@/components/ui/ProjectCard';

function FilterableProjects({ projects }) {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' }
  ];
  
  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);
  
  return (
    <>
      <FilterButtons
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      
      <div className="projects-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </>
  );
}
```

---

## ♿ Accessibility

- Semantic button elements
- Keyboard navigable
- Focus indicators
- Clear active state
- ARIA attributes (can be enhanced)

---

## 🎨 Styling States

### Default Button
- Transparent or light background
- Border
- Dark text

### Active Button
- Primary color background
- White text
- No border or matching border

### Hover Button
- Slight background change
- Cursor pointer
- Smooth transition

---

## 📱 Responsive Behavior

- **Desktop**: Horizontal row
- **Tablet**: May wrap to multiple rows
- **Mobile**: Wraps to vertical stack or scrollable row

---

## 🚀 Enhancement Ideas

1. **Icon Support** - Add icons to filter buttons
2. **Count Badges** - Show item count per filter
3. **Search Integration** - Combine with search bar
4. **Multi-Select** - Allow multiple active filters
5. **Dropdown** - Convert to dropdown on mobile
6. **Animation** - Smooth transitions between filters
