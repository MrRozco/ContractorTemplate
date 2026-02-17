# ProjectsSection Component

Curated display of featured projects with section header and "View All" button.

---

## 📊 Data Structure

```typescript
interface ProjectData {
  id: number;                 // Unique project ID
  title: string;              // Project name
  category: string;           // Project category
  location: string;           // Project location
  image: string;              // Project image URL
  description?: string;       // Optional description
}

interface ProjectsSectionProps {
  title: string;              // Section title
  description: string;        // Section description
  projects: ProjectData[];    // Array of projects (usually 3-6)
  viewAllLink?: string;       // Link to all projects
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `title` - Section heading
- `description` - Section description
- `projects` - Array of project objects
  - Each project requires:
    - `id` - Unique identifier
    - `title` - Project name
    - `category` - Project type
    - `location` - Where the project is
    - `image` - Project image URL

---

## 📋 Optional Fields

- `viewAllLink` - URL to full projects page
  - Default: `'/projects'`

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'gray'`

---

## 💻 Usage

### With CMS Data

```tsx
import ProjectsSection from '@/components/sections/ProjectsSection';

const projectsData = {
  title: 'Featured Projects',
  description: 'Showcasing our recent work',
  projects: [
    {
      id: 1,
      title: 'Modern Office Complex',
      category: 'Commercial',
      location: 'Downtown',
      image: 'https://example.com/project1.jpg'
    }
  ],
  viewAllLink: '/projects',
  background: 'gray'
};

<ProjectsSection {...projectsData} />
```

### Without Data (Uses Defaults)

```tsx
import ProjectsSection from '@/components/sections/ProjectsSection';
import { defaultProjectsSectionData } from '@/components/sections/ProjectsSection/defaults';

<ProjectsSection {...defaultProjectsSectionData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Featured Projects",
  "description": "Explore our recent construction achievements",
  "projects": [
    {
      "id": 1,
      "title": "Modern Office Complex",
      "category": "Commercial",
      "location": "Downtown District",
      "image": "https://cdn.example.com/projects/office.jpg"
    }
  ],
  "viewAllLink": "/projects",
  "background": "gray"
}
```

---

## 🎯 Key Features

- **Curated Display** - Show selected featured projects
- **Section Header** - Title and description
- **View All Button** - Link to complete portfolio
- **Responsive Grid** - Adapts to screen size
- **Project Cards** - Uses ProjectCard component

---

## 🔧 Customization

The ProjectsSection component can be styled through:
- CSS Module: `ProjectsSection.module.scss`
- Uses ProjectCard and SectionHeader components
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 💡 Usage Tips

1. **Show 3-6 projects** - Featured selection only
2. **Best work** - Showcase top projects
3. **Variety** - Mix of project types
4. **Always include** - "View All" button
5. **Recent work** - Keep projects current

---

## 📝 Related Components

- **ProjectCard** - Individual project display
- **SectionHeader** - Title and description
- **Button** - "View All" CTA

---

## 📱 Responsive Behavior

- **Desktop**: 3 columns
- **Tablet**: 2 columns
- **Mobile**: 1 column
