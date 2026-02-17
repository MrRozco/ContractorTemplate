# Hero Component

Large header section with title, description, optional background image, and call-to-action buttons.

---

## 📊 Data Structure

```typescript
interface HeroData {
  title: string | ReactNode;      // Main heading
  description: string;             // Subtitle/description
  backgroundImage?: string;        // Background image URL
  actions?: ReactNode;             // CTA buttons (pass Button components)
  variant?: 'full' | 'medium';    // Size variant
  height?: 'full' | 'medium';     // Alias for variant
}
```

---

## ✅ Required Fields

- `title` - Main heading text
- `description` - Subtitle or description text

---

## 📋 Optional Fields

- `backgroundImage` - URL to background image
  - Recommended size: 1920x1080px
  - Format: JPG or WebP
  - Default: No background (uses solid color)

- `actions` - React nodes for call-to-action buttons
  - Pass Button components
  - Default: No buttons shown

- `variant` / `height` - Size of hero section
  - `'full'` - Full viewport height
  - `'medium'` - Reduced height (default)

---

## 💻 Usage

### With CMS Data

```tsx
import Hero from '@/components/sections/Hero';
import ComponentRenderer from '@/components/utils/ComponentRenderer';
import Button from '@/components/ui/Button';

const heroData = {
  title: 'Welcome to Our Website',
  description: 'We build amazing things',
  backgroundImage: 'https://example.com/hero.jpg',
  actions: (
    <>
      <Button href="/contact">Get Started</Button>
      <Button href="/about" variant="outline">Learn More</Button>
    </>
  ),
  variant: 'medium'
};

<ComponentRenderer componentName="Hero" data={heroData}>
  <Hero data={heroData} />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
<ComponentRenderer componentName="Hero">
  <Hero />
</ComponentRenderer>
```

### Legacy Usage (Still Supported)

```tsx
<Hero
  title="Welcome"
  description="Get started today"
  backgroundImage="https://..."
  variant="medium"
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Building Your Dreams Into Reality",
  "description": "Professional construction services with 30+ years of excellence",
  "backgroundImage": "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920",
  "variant": "medium",
  "buttons": [
    {
      "label": "Get Quote",
      "href": "/contact",
      "variant": "primary"
    },
    {
      "label": "View Projects",
      "href": "/projects",
      "variant": "outline"
    }
  ]
}
```

### Converting CMS Data to Component Props

```tsx
import { getIcon } from '@/utils/iconMapper';

function convertCMSHeroData(cmsData: any): HeroData {
  return {
    title: cmsData.title,
    description: cmsData.description,
    backgroundImage: cmsData.backgroundImage,
    variant: cmsData.variant || 'medium',
    actions: cmsData.buttons ? (
      <>
        {cmsData.buttons.map((btn: any, index: number) => (
          <Button
            key={index}
            href={btn.href}
            variant={btn.variant}
          >
            {btn.label}
          </Button>
        ))}
      </>
    ) : undefined
  };
}

// Usage
const heroData = convertCMSHeroData(cmsResponse);
<Hero data={heroData} />
```

---

## 🎯 Variants

### Full Height Hero

```tsx
const data = {
  title: "Welcome",
  description: "Full viewport hero",
  variant: "full"
};
```

Creates a hero that fills the entire viewport height.

### Medium Height Hero (Default)

```tsx
const data = {
  title: "Welcome",
  description: "Standard hero",
  variant: "medium"
};
```

Creates a hero with reduced height for internal pages.

---

## 🖼️ Image Best Practices

### Recommended Specifications

- **Dimensions:** 1920x1080px (Full HD)
- **Format:** WebP (best), JPG (good), PNG (avoid for photos)
- **File Size:** < 500KB (optimize before upload)
- **Aspect Ratio:** 16:9

### Image Optimization Tips

1. Use image CDN services (Cloudinary, Imgix, etc.)
2. Serve different sizes for different screen sizes
3. Use lazy loading for below-fold images
4. Compress images (TinyPNG, ImageOptim, etc.)

### Example with Image CDN

```tsx
const heroData = {
  title: "Welcome",
  description: "Description",
  backgroundImage: "https://cdn.example.com/hero.jpg?w=1920&q=80&fm=webp"
};
```

---

## 🎨 Styling

### CSS Modules

The component uses CSS modules (`Hero.module.scss`) for styling.

### Available CSS Classes

- `.hero` - Main container
- `.hero--medium` - Medium variant modifier
- `.hero__overlay` - Dark overlay on background image
- `.hero__background` - Background image
- `.hero__content` - Content wrapper
- `.hero__title` - Title text
- `.hero__description` - Description text
- `.hero__actions` - Button container

### Customization

To customize styling, edit `Hero.module.scss` or use the identity system:

```scss
// In styles/identity/_theme-config.scss
$brand-primary-color: #your-color;  // Affects button colors
```

---

## 🧪 Testing

### Test Cases

```tsx
// 1. With complete data
<Hero data={fullData} />

// 2. With minimal data
<Hero data={{ title: "Test", description: "Test" }} />

// 3. Without data (uses defaults)
<Hero />

// 4. With custom actions
<Hero data={{
  title: "Test",
  description: "Test",
  actions: <Button>Custom</Button>
}} />

// 5. Different variants
<Hero data={{ ...data, variant: "full" }} />
<Hero data={{ ...data, variant: "medium" }} />
```

### Expected Behaviors

✅ Renders with complete data  
✅ Falls back to defaults when no data  
✅ Handles missing optional fields gracefully  
✅ Renders ReactNode as title  
✅ Displays custom actions if provided  
✅ Applies correct variant class  
✅ No console errors

---

## 🐛 Common Issues

### Hero not displaying background image

**Possible causes:**
- Invalid image URL
- CORS restrictions
- Image not accessible

**Solutions:**
- Verify URL is correct and accessible
- Check browser network tab for failed requests
- Use absolute URLs, not relative paths
- Ensure CORS headers allow image loading

### Title or description not showing

**Possible causes:**
- CSS z-index issues (content behind overlay)
- Empty strings passed
- Styling conflicts

**Solutions:**
- Check CSS for `.hero__content` z-index
- Verify data is not empty strings
- Inspect element in browser dev tools

### Buttons not rendering

**Possible causes:**
- `actions` prop not provided correctly
- ReactNode not passed properly

**Solutions:**
- Ensure `actions` is ReactNode (JSX elements)
- Check ComponentRenderer console for errors
- Verify Button components are imported

---

## 📝 Default Data

The component uses these defaults when no data is provided:

```typescript
{
  title: 'Building Your Dreams Into Reality',
  description: 'Professional construction services with 30+ years of excellence in delivering quality projects on time and within budget',
  backgroundImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920',
  variant: 'medium'
}
```

See `defaults.ts` for the source.

---

## 🔄 Migration Notes

### Old Usage

```tsx
<Hero
  title="Welcome"
  description="Get started"
  backgroundImage="..."
  variant="medium"
/>
```

### New Usage (Preferred)

```tsx
const heroData = {
  title: "Welcome",
  description: "Get started",
  backgroundImage: "...",
  variant: "medium"
};

<Hero data={heroData} />
```

Both patterns are supported for backward compatibility.

---

## 📚 Related Components

- **Button** - Used for call-to-action buttons in `actions`
- **SectionHeader** - Alternative for simpler headings
- **ContentSection** - For content-heavy sections

---

## 🔗 Links

- [Component Architecture](../COMPONENT_ARCHITECTURE.md)
- [Section Components Guide](../SECTION_COMPONENTS.md)
- [Type Definitions](../../types/components.ts)

---

**Last Updated:** February 12, 2026
