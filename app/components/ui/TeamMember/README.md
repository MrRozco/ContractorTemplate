# TeamMember Component

Card component for displaying team member profiles with photo, name, role, and experience.

---

## 📊 Data Structure

```typescript
interface TeamMemberProps {
  name: string;               // Team member's name
  role: string;               // Job title/position
  experience: string;         // Years of experience
  image: string;              // Profile photo URL
}
```

---

## ✅ Required Fields

- `name` - Team member's full name
- `role` - Job title or position
- `experience` - Experience description
- `image` - Profile photo URL

---

## 📋 Optional Fields

None - all fields are required for complete team member display.

---

## 💻 Usage

### Basic Usage

```tsx
import TeamMember from '@/components/ui/TeamMember';

<TeamMember 
  name="John Anderson"
  role="Founder & CEO"
  experience="30+ years experience"
  image="https://example.com/team/john.jpg"
/>
```

### Multiple Team Members in Grid

```tsx
const team = [
  {
    name: 'John Anderson',
    role: 'Founder & CEO',
    experience: '30+ years',
    image: '/team/john.jpg'
  },
  {
    name: 'Sarah Mitchell',
    role: 'Project Manager',
    experience: '15+ years',
    image: '/team/sarah.jpg'
  },
  {
    name: 'Michael Chen',
    role: 'Lead Architect',
    experience: '20+ years',
    image: '/team/michael.jpg'
  }
];

<div className="team-grid">
  {team.map((member, index) => (
    <TeamMember key={index} {...member} />
  ))}
</div>
```

### In TeamGrid Section

```tsx
// TeamMember is used within TeamGrid
import TeamGrid from '@/components/sections/TeamGrid';

<TeamGrid {...teamGridData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "name": "John Anderson",
  "role": "Founder & CEO",
  "experience": "30+ years experience",
  "image": "https://cdn.example.com/team/john-anderson.jpg"
}
```

---

## 🎯 Key Features

- **Profile Photo** - Circular headshot image
- **Name Display** - Prominent name heading
- **Role/Title** - Job position
- **Experience** - Years of experience
- **Clean Layout** - Professional presentation
- **Responsive** - Works in grid layouts

---

## 🔧 Customization

The TeamMember component can be styled through:
- CSS Module: `TeamMember.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.member` - Card wrapper
- `.imageWrapper` - Image container
- `.image` - Profile photo
- `.info` - Text content wrapper
- `.name` - Member name (h3)
- `.role` - Job title
- `.experience` - Experience text

---

## 💡 Usage Tips

1. **Consistent photos** - Same aspect ratio (square)
2. **Professional images** - High-quality headshots
3. **Clear titles** - Specific job positions
4. **Uniform format** - Consistent experience format
5. **Optimize images** - Compress for web performance

---

## 📷 Image Guidelines

**Recommended specs:**
- Aspect ratio: 1:1 (square)
- Minimum size: 400x400px
- Recommended: 600x600px
- Format: JPG or WebP
- File size: Under 150KB (optimized)

**Photography tips:**
- Professional headshots
- Consistent backgrounds (solid color or blurred)
- Good lighting
- Head and shoulders framing
- Neutral expressions or slight smile
- Similar photo style across team

---

## 🎨 Experience Format

### Recommended Formats

**Years Format:**
```tsx
experience: "30+ years experience"
experience: "15 years experience"
experience: "5+ years experience"
```

**Since Format:**
```tsx
experience: "With company since 1990"
experience: "Joined 2015"
```

**Specialty Format:**
```tsx
experience: "Residential Specialist"
experience: "Commercial Expert"
```

---

## 📋 Common Roles

### Leadership
- Founder & CEO
- Chief Executive Officer
- President
- Managing Director

### Project Management
- Project Manager
- Senior Project Manager
- Construction Manager
- Site Supervisor

### Design
- Lead Architect
- Interior Designer
- Landscape Architect
- Design Director

### Technical
- Chief Engineer
- Structural Engineer
- Electrical Supervisor
- Safety Director

### Operations
- Operations Manager
- Quality Control Manager
- Estimator
- Foreman

---

## ♿ Accessibility

- Semantic HTML structure
- Alt text on images (name of person)
- Proper heading hierarchy (h3 for name)
- High contrast text
- Readable fonts

---

## 📱 Responsive Behavior

TeamMember adapts to its container:
- **Desktop**: Part of 3-column grid
- **Tablet**: Part of 2-column grid
- **Mobile**: Full width in 1-column layout

---

## 🎨 Visual Layout

### Structure
1. **Image** (top)
   - Circular profile photo
   - Full-width within card

2. **Info Section** (bottom)
   - Name (large, bold)
   - Role (medium, primary color)
   - Experience (small, muted)

---

## 🔄 Integration with TeamGrid

```tsx
// TeamGrid component
<div className="team-grid">
  {members.map((member, index) => (
    <TeamMember
      key={index}
      name={member.name}
      role={member.role}
      experience={member.experience}
      image={member.image}
    />
  ))}
</div>
```

---

## 🚀 Enhancement Ideas

1. **Social Links** - Add LinkedIn, email icons
2. **Bio Modal** - Click to view full bio
3. **Hover Effect** - Show bio on hover
4. **Contact Info** - Phone, email display
5. **Certifications** - Display credentials
6. **Specialties** - List areas of expertise
7. **Quote** - Personal or professional quote
8. **Video Introduction** - Link to video profile

---

## 📝 Content Guidelines

### Name
- Use full legal name or preferred name
- Include middle initial if preferred
- Use proper capitalization

### Role
- Use official job title
- Be specific (not just "Manager")
- Keep to one line if possible

### Experience
- Be consistent across all members
- Use "+" for approximate values
- Include relevant context
- Keep it brief

---

## 🎯 Display Patterns

### Executive Team
```tsx
{
  name: "John Anderson",
  role: "Founder & CEO",
  experience: "30+ years experience"
}
```

### Project Team
```tsx
{
  name: "Sarah Mitchell",
  role: "Senior Project Manager",
  experience: "Commercial Specialist"
}
```

### Technical Team
```tsx
{
  name: "Michael Chen",
  role: "Lead Architect",
  experience: "LEED Certified Professional"
}
```

---

## 💡 Best Practices

1. **Order strategically** - Leadership first, then by department
2. **Update regularly** - Keep photos and roles current
3. **Equal representation** - Similar photo quality for all
4. **Consistent formatting** - Same style for all experience text
5. **Professional tone** - Formal titles and descriptions
