# ProjectDetailCard Component

Detailed project card with extended information including description, completion date, and client details.

---

## 📊 Data Structure

```typescript
interface ProjectDetailCardProps {
  id: number;                 // Unique project ID
  title: string;              // Project name
  category: string;           // Project category
  location: string;           // Project location
  date: string;               // Completion date
  client: string;             // Client name
  description: string;        // Project description
  image: string;              // Project image URL
}
```

---

## ✅ Required Fields

- `id` - Unique project identifier
- `title` - Project name
- `category` - Project type/category
- `location` - Where the project is located
- `date` - Completion date
- `client` - Client/company name
- `description` - Project description text
- `image` - Project image URL

---

## 📋 Optional Fields

None - all fields are required for complete project details.

---

## 💻 Usage

### Basic Usage

```tsx
import ProjectDetailCard from '@/components/ui/ProjectDetailCard';

<ProjectDetailCard 
  id={1}
  title="Modern Office Complex"
  category="Commercial"
  location="Downtown District"
  date="June 2023"
  client="Tech Innovations Inc."
  description="A state-of-the-art office building..."
  image="https://example.com/project.jpg"
/>
```

### In Grid Layout

```tsx
const projects = [
  {
    id: 1,
    title: 'Office Complex',
    category: 'Commercial',
    location: 'Downtown',
    date: 'June 2023',
    client: 'Tech Corp',
    description: 'Modern office space...',
    image: '/images/project1.jpg'
  },
  // ... more projects
];

<div className="projects-grid">
  {projects.map(project => (
    <ProjectDetailCard key={project.id} {...project} />
  ))}
</div>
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
  "date": "June 2023",
  "client": "Tech Innovations Inc.",
  "description": "A state-of-the-art office building featuring sustainable design and modern amenities.",
  "image": "https://cdn.example.com/projects/office-complex.jpg"
}
```

---

## 🎯 Key Features

- **Linked Card** - Links to `/projects/{id}`
- **Rich Details** - More information than ProjectCard
- **Icon Indicators** - Icons for location, date, client
- **Description** - Project overview text
- **Category Badge** - Visual category indicator
- **Hover Effects** - Interactive overlay
- **Responsive** - Adapts to container

---

## 🔧 Customization

The ProjectDetailCard component can be styled through:
- CSS Module: `ProjectDetailCard.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 💡 Usage Tips

1. **Quality images** - Use high-res project photos
2. **Concise descriptions** - 2-3 sentences ideal
3. **Consistent dates** - Use uniform date format
4. **Client names** - Use official company names
5. **Category consistency** - Match ProjectCard categories

---

## 📷 Image Guidelines

**Recommended specs:**
- Aspect ratio: 4:3 or 16:9
- Minimum size: 1000x750px
- Format: JPG or WebP
- File size: Under 400KB (optimized)

---

## 🎨 Detail Fields

### Location
- Icon: MapPin
- Shows: City, neighborhood, or address
- Format: "Downtown District" or "123 Main St"

### Date
- Icon: Calendar
- Shows: Completion date or duration
- Format: "June 2023" or "Q2 2023"

### Client
- Icon: User
- Shows: Client or company name
- Format: "Tech Innovations Inc." or "Private Client"

---

## 🔗 Linking Behavior

Cards link to: `/projects/{id}`

Make sure detail pages exist:
```tsx
// app/projects/[id]/page.tsx
export default function ProjectPage({ params }) {
  const { id } = params;
  // Fetch and display full project details
}
```

---

## ♿ Accessibility

- Semantic HTML
- Alt text on images
- Icon + text labels
- Keyboard navigable
- Focus indicators
- High contrast

---

## 📱 Responsive Behavior

- **Desktop**: Card in grid (2-3 columns)
- **Tablet**: Card in 2-column grid
- **Mobile**: Full width, stacked content

---

## 🎨 Visual Hierarchy

1. **Image** - Primary visual
2. **Category Badge** - Project type
3. **Title** - Project name (h3)
4. **Description** - Brief overview
5. **Details** - Location, date, client

---

## 🔄 Comparison with ProjectCard

### ProjectCard (Simple)
- Basic project info
- Title, category, location
- Grid preview/listing
- Smaller, more compact

### ProjectDetailCard (Detailed)
- Extended project info
- Includes date, client, description
- Featured/highlighted projects
- Larger, more detailed

---

## 💡 When to Use

**Use ProjectDetailCard for:**
- Featured projects page
- Project showcase sections
- Portfolio highlights
- Case study previews

**Use ProjectCard for:**
- All projects grid
- Filtered listings
- Category pages
- Search results

---

## 🚀 Enhancement Ideas

1. **Gallery** - Multiple project images
2. **Tags** - Project tags/keywords
3. **Statistics** - Budget, timeline, team size
4. **Testimonial** - Client quote
5. **Awards** - Recognition badges
6. **Related Projects** - Similar work
7. **CTA Button** - Direct action
8. **Video** - Project video embed
