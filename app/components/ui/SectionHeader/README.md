# SectionHeader Component

Reusable section heading component with title, optional description, and alignment options.

---

## 📊 Data Structure

```typescript
interface SectionHeaderProps {
  title: string | ReactNode;  // Section heading
  description?: string;       // Optional description
  align?: 'left' | 'center';  // Text alignment
}
```

---

## ✅ Required Fields

- `title` - Section heading text (can be string or ReactNode)

---

## 📋 Optional Fields

- `description` - Supporting description text
  - Default: None (not displayed)

- `align` - Text alignment
  - Options: `'left'` | `'center'`
  - Default: `'center'`

---

## 💻 Usage

### Basic Usage

```tsx
import SectionHeader from '@/components/ui/SectionHeader';

<SectionHeader 
  title="Our Services"
  description="Comprehensive construction solutions"
/>
```

### Left-Aligned

```tsx
<SectionHeader 
  title="About Our Company"
  description="Building excellence since 1990"
  align="left"
/>
```

### Title Only

```tsx
<SectionHeader title="Featured Projects" />
```

### With ReactNode Title

```tsx
<SectionHeader 
  title={<>Building <span className="highlight">Excellence</span></>}
  description="Quality construction services"
/>
```

---

## 🎯 Key Features

- **Flexible Title** - Accepts string or ReactNode
- **Optional Description** - Include or omit as needed
- **Alignment Control** - Center or left align
- **Semantic HTML** - Proper heading hierarchy (h2)
- **Responsive** - Works on all screen sizes
- **Consistent Styling** - Maintains design system

---

## 🔧 Customization

The SectionHeader component can be styled through:
- CSS Module: `SectionHeader.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.header` - Container element
- `.header--left` - Left alignment modifier
- `.header--center` - Center alignment modifier
- `.header__title` - Title (h2) element
- `.header__description` - Description (p) element

---

## 💡 Usage Tips

1. **Keep titles short** - 2-5 words ideal
2. **Concise descriptions** - 1-2 sentences maximum
3. **Use center align** - For symmetrical sections
4. **Use left align** - For asymmetrical or text-heavy sections
5. **Consistent hierarchy** - Use throughout site for section headings

---

## 🎨 Common Patterns

### Services Section
```tsx
<SectionHeader 
  title="Our Services"
  description="Comprehensive construction solutions for every need"
  align="center"
/>
```

### About Section
```tsx
<SectionHeader 
  title="About Our Company"
  description="Building excellence since 1990"
  align="left"
/>
```

### Projects Section
```tsx
<SectionHeader 
  title="Featured Projects"
  description="Explore our recent construction achievements"
  align="center"
/>
```

### Team Section
```tsx
<SectionHeader 
  title="Meet Our Team"
  description="Expert professionals dedicated to your success"
  align="center"
/>
```

---

## 📝 Title Formatting

### Simple String
```tsx
title="Our Services"
```

### With Highlighted Word
```tsx
title={
  <>
    Building <span className="accent">Excellence</span>
  </>
}
```

### With Line Break
```tsx
title={
  <>
    Quality Construction<br />Services
  </>
}
```

---

## ♿ Accessibility

- Semantic HTML (h2 for title, p for description)
- Proper heading hierarchy
- High contrast text
- Readable font sizes
- Clear visual hierarchy

---

## 📱 Responsive Behavior

- **Desktop**: Full width with specified alignment
- **Tablet**: Maintains alignment, may adjust spacing
- **Mobile**: Typically switches to left align for readability

---

## 🎨 Alignment Examples

### Center Aligned
Best for:
- Services grids
- Project galleries
- Testimonials
- Features sections
- Statistics

```tsx
<SectionHeader title="Our Services" align="center" />
```

### Left Aligned
Best for:
- About sections
- Story sections
- Blog posts
- Text-heavy content
- Asymmetrical layouts

```tsx
<SectionHeader title="Our Story" align="left" />
```

---

## 🔄 Usage in Section Components

Many section components use SectionHeader internally:

```tsx
// In ProjectsGrid component
{title && <SectionHeader title={title} description={description} />}

// In ServicesGrid component
{title && <SectionHeader title={title} description={description} />}

// In TeamGrid component
{title && <SectionHeader title={title} description={description} />}
```

---

## 🎯 Design Considerations

**Title:**
- Large, bold font
- Primary heading color
- Clear visual weight

**Description:**
- Smaller than title
- Muted color (often gray)
- Readable line height
- Maximum width for readability

**Spacing:**
- Margin below for section separation
- Consistent padding
- Responsive spacing adjustments

---

## 💡 Best Practices

1. **One per section** - Use once at the start of each major section
2. **Descriptive titles** - Clear, action-oriented language
3. **Value-focused descriptions** - Explain benefits, not just features
4. **Consistent alignment** - Match alignment to section layout
5. **SEO-friendly** - Use keywords naturally in titles

---

## 🚀 Enhancement Ideas

1. **Subtitle Support** - Add optional subtitle field
2. **Icon Support** - Optional decorative icon
3. **Underline/Accent** - Visual accent line under title
4. **Animation** - Fade-in or slide-in on scroll
5. **Breadcrumbs** - Integrate breadcrumb navigation
6. **CTA Button** - Optional action button
7. **Tag Line** - Small text above title
