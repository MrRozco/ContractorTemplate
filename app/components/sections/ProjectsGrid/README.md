# ProjectsGrid Component

Grid display of project cards with optional header and call-to-action button.

---

## 📊 Data Structure

```typescript
interface Project {
  id: number;                 // Unique project ID
  title: string;              // Project name
  category: string;           // Project category/type
  location: string;           // Project location
  image: string;              // Project image URL
}

interface ProjectsGridProps {
  title?: string;             // Section title
  description?: string;       // Section description
  projects: Project[];        // Array of projects
  background?: 'white' | 'gray';  // Background variant
  showButton?: boolean;       // Show "View All" button
  buttonText?: string;        // Button text
  buttonHref?: string;        // Button link
  buttonIcon?: ReactNode;     // Button icon
}
```

---

## ✅ Required Fields

- `projects` - Array of project objects
  - Each project requires:
    - `id` - Unique identifier (number)
    - `title` - Project name
    - `category` - Project type/category
    - `location` - Where the project is located
    - `image` - Project image URL

---

## 📋 Optional Fields

- `title` - Section heading
  - Default: None (no header shown)

- `description` - Section description
  - Default: None

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'gray'`

- `showButton` - Display "View All" button
  - Default: `false`

- `buttonText` - Button label
  - Default: `'View All Projects'`

- `buttonHref` - Button destination
  - Default: `'/projects'`

- `buttonIcon` - Icon for button
  - Default: None

---

## 💻 Usage

### With CMS Data

```tsx
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import { ArrowRight } from 'lucide-react';

const projectsData = {
  title: 'Our Recent Projects',
  description: 'Explore our portfolio',
  projects: [
    {
      id: 1,
      title: 'Modern Office Complex',
      category: 'Commercial',
      location: 'Downtown',
      image: 'https://example.com/project1.jpg'
    },
    {
      id: 2,
      title: 'Luxury Home',
      category: 'Residential',
      location: 'Suburbs',
      image: 'https://example.com/project2.jpg'
    }
  ],
  background: 'gray',
  showButton: true,
  buttonText: 'View All Projects',
  buttonHref: '/projects',
  buttonIcon: <ArrowRight />
};

<ProjectsGrid {...projectsData} />
```

### Without Data (Uses Defaults)

```tsx
import { defaultProjectsGridData } from '@/components/sections/ProjectsGrid/defaults';

<ProjectsGrid {...defaultProjectsGridData} />
```

### Minimal Usage (Projects Only)

```tsx
<ProjectsGrid 
  projects={myProjects}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Our Recent Projects",
  "description": "Explore our portfolio of completed projects",
  "projects": [
    {
      "id": 1,
      "title": "Modern Office Complex",
      "category": "Commercial",
      "location": "Downtown District",
      "image": "https://cdn.example.com/projects/office-complex.jpg"
    },
    {
      "id": 2,
      "title": "Luxury Family Home",
      "category": "Residential",
      "location": "Maple Grove",
      "image": "https://cdn.example.com/projects/family-home.jpg"
    }
  ],
  "background": "gray",
  "showButton": true,
  "buttonText": "View All Projects",
  "buttonHref": "/projects"
}
```

---

## 🎯 Key Features

- **Responsive Grid** - Adapts from 1 to 3 columns
- **Project Cards** - Uses ProjectCard component
- **Optional Header** - SectionHeader integration
- **Optional CTA** - "View All" button
- **Linked Cards** - Cards link to project detail pages
- **Category Badges** - Visual category indicators
- **Hover Effects** - Interactive card animations

---

## 🔧 Customization

The ProjectsGrid component can be styled through:
- CSS Module: `ProjectsGrid.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Grid behavior:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

---

## 📝 Related Components

- **ProjectCard** - Individual project display
- **SectionHeader** - Title and description
- **Button** - Optional CTA button

---

## 💡 Usage Tips

1. **Show 3, 6, or 9 projects** - Works best in multiples of 3
2. **Consistent images** - Use same aspect ratio for all
3. **Image size** - Recommended 800x600px minimum
4. **Short titles** - 3-5 words maximum
5. **Clear categories** - Use consistent category names
6. **Enable button** - For featured/preview grids

---

## 🎨 Common Project Categories

For construction/landscaping:
- Residential
- Commercial
- Industrial
- Renovation
- New Construction
- Landscaping
- Interior Design
- Restoration

---

## 📱 Responsive Behavior

- **Desktop** (>1024px): 3 columns
- **Tablet** (768-1024px): 2 columns
- **Mobile** (<768px): 1 column (stacked)

---

## 🔗 Linking

Cards automatically link to `/projects/{id}`
- Ensure project detail pages exist
- Use consistent ID system
- IDs should be unique numbers

---

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Alt text on images (via ProjectCard)
- Keyboard navigable links
- Focus indicators
