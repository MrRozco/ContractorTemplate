# 📦 Section Components Data Guide

Section components are large, self-contained sections that compose pages.

---

## 🦸 Hero

**Location:** `components/sections/Hero/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface HeroData {
  title: string | ReactNode;
  description: string;
  backgroundImage?: string;
  actions?: ReactNode;          // Pass Button components
  variant?: 'full' | 'medium';
  height?: 'full' | 'medium';   // Alias for variant
}
```

### Required Fields
- ✅ `title`
- ✅ `description`

### Optional Fields
- `backgroundImage` - Hero background image URL
- `actions` - React nodes (typically buttons)
- `variant` or `height` - Size variant

### CMS Example

```json
{
  "title": "Building Your Dreams Into Reality",
  "description": "Professional construction services with 30+ years of excellence",
  "backgroundImage": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920",
  "variant": "medium"
}
```

---

## 🔧 ServicesGrid

**Location:** `components/sections/ServicesGrid/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface ServicesGridData {
  title?: string;
  description?: string;
  services: Array<{
    icon: LucideIcon;           // Icon component from lucide-react
    title: string;
    description: string;
    link?: string;
  }>;
  background?: 'white' | 'gray';
  columns?: 2 | 3;
}
```

### Required Fields
- ✅ `services` array with at least one service
- ✅ Each service needs: `icon`, `title`, `description`

### CMS Example

```json
{
  "title": "Our Services",
  "description": "Comprehensive construction solutions",
  "background": "gray",
  "columns": 3,
  "services": [
    {
      "iconName": "Building",      // String name, converted to icon
      "title": "General Construction",
      "description": "Complete construction services...",
      "link": "/services/construction"
    }
  ]
}
```

**Note:** Icon names should map to Lucide React icons. See `utils/iconMapper.ts` for mapping.

---

## 📊 Stats

**Location:** `components/sections/Stats/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface StatsData {
  stats: Array<{
    value: string;              // e.g., "500+", "30 years"
    label: string;              // e.g., "Projects Completed"
  }>;
  background?: 'white' | 'gray' | 'dark';
  variant?: 'default' | 'compact';
}
```

### Required Fields
- ✅ `stats` array (recommended: 2-4 items)
- ✅ Each stat needs: `value`, `label`

### CMS Example

```json
{
  "background": "primary",
  "variant": "default",
  "stats": [
    { "value": "500+", "label": "Projects Completed" },
    { "value": "30+", "label": "Years Experience" },
    { "value": "98%", "label": "Client Satisfaction" },
    { "value": "150+", "label": "Expert Team" }
  ]
}
```

---

## 🏗️ ProjectsSection

**Location:** `components/sections/ProjectsSection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface ProjectsSectionData {
  title: string;
  description: string;
  projects: Array<{
    id: number;
    title: string;
    category: string;
    location: string;
    image: string;
  }>;
  viewAllLink?: string;
  background?: 'white' | 'gray';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`
- ✅ `projects` array
- ✅ Each project needs: `id`, `title`, `category`, `location`, `image`

### CMS Example

```json
{
  "title": "Featured Projects",
  "description": "Explore our portfolio",
  "background": "white",
  "viewAllLink": "/projects",
  "projects": [
    {
      "id": 1,
      "title": "Modern Office Complex",
      "category": "Commercial",
      "location": "Downtown",
      "image": "https://..."
    }
  ]
}
```

---

## 📞 ContactSection

**Location:** `components/sections/ContactSection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface ContactSectionData {
  title: string;
  description: string;
  formData: {
    fields: Array<{
      name: string;
      label: string;
      type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
      placeholder?: string;
      required?: boolean;
      options?: string[];       // For select fields
    }>;
    submitButton: { label: string };
    endpoint?: string;          // API endpoint
  };
  contactInfo: {
    address: string;
    phone: string;
    email: string;
    hours: string;
  };
  background?: 'white' | 'gray';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`
- ✅ `formData.fields`
- ✅ `contactInfo` (all fields)

---

## 🎯 CTASection

**Location:** `components/sections/CTASection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface CTASectionData {
  title: string;
  description: string;
  primaryButton?: {
    label: string;
    href: string;
  };
  secondaryButton?: {
    label: string;
    href: string;
  };
  background?: 'primary' | 'secondary' | 'dark';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`

### CMS Example

```json
{
  "title": "Ready to Start Your Project?",
  "description": "Let's discuss your construction vision",
  "primaryButton": {
    "label": "Get Started",
    "href": "/contact"
  },
  "secondaryButton": {
    "label": "View Portfolio",
    "href": "/projects"
  },
  "background": "primary"
}
```

---

## ❓ FAQSection

**Location:** `components/sections/FAQSection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface FAQSectionData {
  title: string;
  description: string;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  background?: 'white' | 'gray';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`
- ✅ `faqs` array
- ✅ Each FAQ needs: `question`, `answer`

---

## 📖 StorySection

**Location:** `components/sections/StorySection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface StorySectionData {
  title: string;
  description: string;
  features: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
  }>;
  image: string;
  imagePosition?: 'left' | 'right';
  background?: 'white' | 'gray';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`
- ✅ `features` array
- ✅ `image`

---

## 👥 TeamGrid

**Location:** `components/sections/TeamGrid/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface TeamGridData {
  title: string;
  description: string;
  members: Array<{
    name: string;
    role: string;
    image: string;
    bio?: string;
    social?: {
      linkedin?: string;
      twitter?: string;
      email?: string;
    };
  }>;
  columns?: 2 | 3 | 4;
  background?: 'white' | 'gray';
}
```

### Required Fields
- ✅ `title`
- ✅ `description`
- ✅ `members` array
- ✅ Each member needs: `name`, `role`, `image`

---

## 🗺️ MapSection

**Location:** `components/sections/MapSection/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface MapSectionData {
  title?: string;
  description?: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapStyle?: 'default' | 'satellite' | 'terrain';
  zoom?: number;
}
```

### Required Fields
- ✅ `address`
- ✅ `coordinates.lat`
- ✅ `coordinates.lng`

---

## 🔄 BeforeAfterSlider

**Location:** `components/sections/BeforeAfterSlider/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface BeforeAfterSliderData {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}
```

### Required Fields
- ✅ `beforeImage`
- ✅ `afterImage`

---

## 📝 Common Patterns

### Background Options
All sections support: `'white'`, `'gray'`, `'dark'`, `'primary'`, `'secondary'`

### Image URLs
- Use absolute URLs for production
- Optimize images before upload
- Recommended: WebP format, ~800px-1920px width

### Icons
- Use Lucide React icon names as strings in CMS
- Map to actual icons via `iconMapper` utility
- Common icons: Building, Award, Users, Clock, CheckCircle

---

## 🐛 Debugging

### Section not rendering
1. Check ComponentRenderer console logs
2. Verify required fields are present
3. Check data structure matches interface

### Images not loading
1. Verify image URLs are accessible
2. Check CORS settings for external images
3. Use absolute URLs, not relative paths

### Icons not showing
1. Verify icon name is correct (case-sensitive)
2. Check `iconMapper.ts` for supported icons
3. Fallback icon (Box) used for unknown names

---

**Last Updated:** February 12, 2026
