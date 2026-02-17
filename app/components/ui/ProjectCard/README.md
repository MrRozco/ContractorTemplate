# ProjectCard Component

Clickable card component for displaying project preview with image, title, category, and location.

---

## 📊 Data Structure

```typescript
interface ProjectCardProps {
  id: number;                 // Unique project ID
  title: string;              // Project name
  category: string;           // Project category/type
  location: string;           // Project location
  image: string;              // Project image URL
}
```

---

## ✅ Required Fields

- `id` - Unique project identifier (used for linking)
- `title` - Project name
- `category` - Project type/category
- `location` - Where the project is located
- `image` - Project image URL

---

## 📋 Optional Fields

None - all fields are required for proper display and functionality.

---

## 💻 Usage

### Basic Usage

```tsx
import ProjectCard from '@/components/ui/ProjectCard';

<ProjectCard 
  id={1}
  title="Modern Office Complex"
  category="Commercial"
  location="Downtown District"
  image="https://example.com/project.jpg"
/>
```

### In Grid

```tsx
const projects = [
  {
    id: 1,
    title: 'Office Complex',
    category: 'Commercial',
    location: 'Downtown',
    image: '/images/project1.jpg'
  },
  // ... more projects
];

<div className="projects-grid">
  {projects.map(project => (
    <ProjectCard key={project.id} {...project} />
  ))}
</div>
```

### In ProjectsGrid Section

```tsx
// ProjectCard is used within ProjectsGrid
import ProjectsGrid from '@/components/sections/ProjectsGrid';

<ProjectsGrid {...projectsGridData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "id": 1,
  "title": "Modern Office Complex",
  "category": "Commercial",
  "location": "Downtown District",
  "image": "https://cdn.example.com/projects/office-complex.jpg"
}
```

---

## 🎯 Key Features

- **Linked Card** - Automatically links to `/projects/{id}`
- **Image Display** - Full-width project image
- **Category Badge** - Visual category indicator
- **Hover Effects** - Image overlay and animations
- **Responsive** - Works in various grid layouts
- **Next.js Link** - Uses Next.js Link for client-side navigation

---

## 🔧 Customization

The ProjectCard component can be styled through:
- CSS Module: `ProjectCard.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.card` - Card wrapper (Link element)
- `.card__imageWrapper` - Image container
- `.card__image` - Image element
- `.card__overlay` - Hover overlay
- `.card__badge` - Category badge
- `.card__title` - Project title
- `.card__location` - Location text

---

## 💡 Usage Tips

1. **Consistent images** - Use same aspect ratio for all
2. **Image size** - Recommended 800x600px minimum
3. **Optimize images** - Use WebP format for performance
4. **Short titles** - 3-6 words maximum
5. **Clear categories** - Use consistent category names
6. **Unique IDs** - Ensure each project has unique ID

---

## 📷 Image Guidelines

**Recommended specs:**
- Aspect ratio: 4:3 or 16:9
- Minimum size: 800x600px
- Format: JPG or WebP
- File size: Under 300KB (optimized)

**Photography tips:**
- Professional project photos
- Good lighting
- Clear subject matter
- Before/after shots work well
- Show completed work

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
- Remodeling

---

## 🔗 Linking Behavior

Cards automatically link to: `/projects/{id}`

Ensure you have corresponding project detail pages:
```
/app/projects/[id]/page.tsx
```

Example detail page:
```tsx
export default function ProjectDetailPage({ params }) {
  const projectId = params.id;
  // Fetch and display project details
}
```

---

## ♿ Accessibility

- Semantic HTML (uses Next.js Link)
- Alt text on images
- Clear link destination
- Keyboard navigable
- Focus indicators
- High contrast text

---

## 📱 Responsive Behavior

Card adapts to its container:
- **Desktop**: Part of 3-column grid
- **Tablet**: Part of 2-column grid
- **Mobile**: Full width in 1-column layout

---

## 🎨 Visual States

### Default
- Image with slight overlay
- Visible badge
- Title and location below

### Hover
- Darker overlay
- Image scale effect
- Badge color change
- Smooth transitions

### Focus
- Outline indicator
- Accessibility-friendly

---

## 🔄 Integration with Filtering

Works seamlessly with FilterButtons:

```tsx
'use client';
import { useState } from 'react';
import FilterButtons from '@/components/ui/FilterButtons';
import ProjectCard from '@/components/ui/ProjectCard';

function FilterableProjects({ allProjects }) {
  const [filter, setFilter] = useState('all');
  
  const filtered = filter === 'all' 
    ? allProjects 
    : allProjects.filter(p => p.category.toLowerCase() === filter);
  
  return (
    <>
      <FilterButtons {...filterProps} />
      <div className="grid">
        {filtered.map(project => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </>
  );
}
```

---

## 🚀 Enhancement Ideas

1. **Lazy Loading** - Load images on scroll
2. **Favorite/Save** - Add bookmark functionality
3. **Share** - Social media sharing
4. **View Count** - Track project views
5. **Tags** - Additional metadata tags
6. **Animation** - Entrance animations
7. **Placeholder** - Loading skeleton
8. **Video Thumbnail** - Support for video projects
