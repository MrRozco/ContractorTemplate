# FilterSection Component

Section wrapper for filter buttons, typically used to filter projects or content.

---

## 📊 Data Structure

```typescript
interface Filter {
  label: string;              // Display text
  value: string;              // Filter value/ID
}

interface FilterSectionProps {
  filters: Filter[];          // Array of filter options
  activeFilter: string;       // Currently active filter value
  onFilterChange: (filter: string) => void;  // Filter change handler
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `filters` - Array of filter option objects
  - Each filter requires:
    - `label` - Display text for the button
    - `value` - Unique identifier for the filter
- `activeFilter` - Currently selected filter value
- `onFilterChange` - Callback function when filter changes

---

## 📋 Optional Fields

- `background` - Background color variant
  - Options: `'white'` | `'gray'`
  - Default: `'white'`

---

## 💻 Usage

### With State Management

```tsx
'use client';
import { useState } from 'react';
import FilterSection from '@/components/sections/FilterSection';

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Renovation', value: 'renovation' }
  ];
  
  return (
    <FilterSection
      filters={filters}
      activeFilter={activeFilter}
      onFilterChange={setActiveFilter}
      background="white"
    />
  );
}
```

### With Filtering Logic

```tsx
'use client';
import { useState } from 'react';
import FilterSection from '@/components/sections/FilterSection';

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [projects, setProjects] = useState(allProjects);
  
  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setProjects(allProjects);
    } else {
      setProjects(allProjects.filter(p => p.category === filter));
    }
  };
  
  return (
    <>
      <FilterSection
        filters={filterOptions}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />
      {/* Display filtered projects */}
    </>
  );
}
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "filters": [
    { "label": "All Projects", "value": "all" },
    { "label": "Residential", "value": "residential" },
    { "label": "Commercial", "value": "commercial" },
    { "label": "Renovation", "value": "renovation" },
    { "label": "Landscaping", "value": "landscaping" }
  ],
  "activeFilter": "all",
  "background": "white"
}
```

**Note:** `onFilterChange` must be provided as a function prop, not from CMS data.

---

## 🎯 Key Features

- **Interactive Filtering** - Click to switch between categories
- **Active State** - Visual indication of selected filter
- **Flexible Options** - Any number of filter buttons
- **Background Variants** - White or gray backgrounds
- **Responsive** - Buttons wrap on smaller screens
- **Client-Side** - Requires 'use client' directive

---

## 🔧 Customization

The FilterSection component can be styled through:
- CSS Module: `FilterSection.module.scss`
- Uses FilterButtons component internally
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 📝 Related Components

- **FilterButtons** - The actual button group component
- Used as a wrapper/container for FilterButtons

---

## 💡 Usage Tips

1. **Include 'All' option** - Let users see everything
2. **Keep labels short** - 1-2 words ideal
3. **5-7 filters max** - Too many becomes overwhelming
4. **Logical ordering** - All first, then alphabetical or by importance
5. **Match filter values** - Use same values as your data categories

---

## 🎨 Common Filter Categories

For construction/landscaping:
- All Projects
- Residential
- Commercial
- Industrial
- Renovation
- New Construction
- Landscaping
- Interior Design

---

## 🔄 Integration Pattern

Typically used with:
- ProjectsGrid or ProjectsSection
- Custom filtered content displays
- State management (useState, Zustand, etc.)

```tsx
<FilterSection {...filterProps} />
<ProjectsGrid projects={filteredProjects} />
```

---

## ⚠️ Important Notes

- Requires `'use client'` directive in parent component
- Must manage state in parent component
- `onFilterChange` receives the filter value (string)
- Works with any filterable content, not just projects
