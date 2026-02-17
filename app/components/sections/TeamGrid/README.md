# TeamGrid Component

Grid display of team member cards with optional section header.

---

## 📊 Data Structure

```typescript
interface Member {
  name: string;               // Team member name
  role: string;               // Job title/role
  experience: string;         // Years of experience
  image: string;              // Profile image URL
}

interface TeamGridProps {
  title?: string;             // Section title
  description?: string;       // Section description
  members: Member[];          // Array of team members
  background?: 'white' | 'gray';  // Background variant
}
```

---

## ✅ Required Fields

- `members` - Array of team member objects
  - Each member requires:
    - `name` - Full name
    - `role` - Job title or position
    - `experience` - Experience description
    - `image` - Profile photo URL

---

## 📋 Optional Fields

- `title` - Section heading
  - Default: None (no header shown)

- `description` - Section description
  - Default: None

- `background` - Background color
  - Options: `'white'` | `'gray'`
  - Default: `'gray'`

---

## 💻 Usage

### With CMS Data

```tsx
import TeamGrid from '@/components/sections/TeamGrid';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const teamData = {
  title: 'Meet Our Team',
  description: 'Our experienced professionals',
  members: [
    {
      name: 'John Anderson',
      role: 'Founder & CEO',
      experience: '30+ years experience',
      image: 'https://example.com/john.jpg'
    },
    {
      name: 'Sarah Mitchell',
      role: 'Project Manager',
      experience: '15+ years experience',
      image: 'https://example.com/sarah.jpg'
    }
  ],
  background: 'gray'
};

<ComponentRenderer componentName="TeamGrid" data={teamData}>
  <TeamGrid {...teamData} />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultTeamGridData } from '@/components/sections/TeamGrid/defaults';

<TeamGrid {...defaultTeamGridData} />
```

### Minimal Usage (Members Only)

```tsx
<TeamGrid members={teamMembers} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Meet Our Team",
  "description": "Our experienced professionals are dedicated to excellence",
  "members": [
    {
      "name": "John Anderson",
      "role": "Founder & CEO",
      "experience": "30+ years experience",
      "image": "https://cdn.example.com/team/john-anderson.jpg"
    },
    {
      "name": "Sarah Mitchell",
      "role": "Project Manager",
      "experience": "15+ years experience",
      "image": "https://cdn.example.com/team/sarah-mitchell.jpg"
    },
    {
      "name": "Michael Chen",
      "role": "Lead Architect",
      "experience": "20+ years experience",
      "image": "https://cdn.example.com/team/michael-chen.jpg"
    }
  ],
  "background": "gray"
}
```

---

## 🎯 Key Features

- **Responsive Grid** - Adapts from 1 to 3 columns
- **Team Member Cards** - Professional profile display
- **Optional Header** - SectionHeader integration
- **Profile Images** - Circular headshots
- **Experience Display** - Shows years of experience
- **Clean Layout** - Professional team presentation

---

## 🔧 Customization

The TeamGrid component can be styled through:
- CSS Module: `TeamGrid.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Grid behavior:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

---

## 📝 Related Components

- **TeamMember** - Individual team member card
- **SectionHeader** - Title and description

---

## 💡 Usage Tips

1. **Show 3, 6, or 9 members** - Works best in multiples of 3
2. **Consistent images** - Use same aspect ratio (square recommended)
3. **Image size** - Recommended 400x400px minimum
4. **Professional photos** - Use high-quality headshots
5. **Clear roles** - Use specific, descriptive titles
6. **Experience format** - Use consistent format (e.g., "15+ years")

---

## 📷 Image Guidelines

**Recommended specs:**
- Aspect ratio: 1:1 (square)
- Minimum size: 400x400px
- Format: JPG or WebP
- File size: Under 200KB (optimized)

**Photography tips:**
- Professional headshots preferred
- Consistent backgrounds
- Good lighting
- Neutral or brand-colored backgrounds
- Consistent framing

---

## 📱 Responsive Behavior

- **Desktop** (>1024px): 3 columns
- **Tablet** (768-1024px): 2 columns
- **Mobile** (<768px): 1 column (stacked)

---

## 🎨 Common Team Roles

For construction/landscaping:
- Founder/CEO
- Project Manager
- Lead Architect
- Site Supervisor
- Safety Director
- Interior Designer
- Landscape Architect
- Estimator
- Foreman
- Quality Control Manager

---

## ♿ Accessibility

- Semantic HTML structure
- Proper heading hierarchy
- Alt text on images (via TeamMember)
- High contrast text
- Readable fonts
- Clear visual hierarchy

---

## 💡 Additional Ideas

Consider adding:
- Social media links (LinkedIn, email)
- Certifications/licenses
- Special skills or expertise
- Personal bio (on hover or modal)
- Contact information
- Team member detail pages
