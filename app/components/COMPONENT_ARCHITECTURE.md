# 🧩 Component Architecture Documentation

This document explains the organization and data structure for all components in the application.

---

## 📁 Component Organization

Components are organized into three categories:

### 1. **Global Components** (`components/global/`)
Components that appear across multiple pages (layout elements)
- Navbar
- Footer

### 2. **Section Components** (`components/sections/`)
Large, self-contained sections that compose pages
- Hero
- ServicesGrid
- ProjectsSection
- ContactSection
- CTASection
- FAQSection
- StorySection
- InfoSection
- ProjectsGrid
- TeamGrid
- FilterSection
- ContentSection
- BeforeAfterSlider
- MapSection
- Stats

### 3. **UI Components** (`components/ui/`)
Reusable UI elements used within sections
- Button
- ServiceCard
- ProjectCard
- ProjectDetailCard
- SectionHeader
- FAQItem
- TeamMember
- InfoCard
- FeatureList
- FilterButtons
- ContactForm
- ContactInfo

---

## 🔄 Data Flow Pattern

All components follow this pattern:

```tsx
import { defaultData } from './defaults';

interface ComponentProps {
  data?: ComponentData;
}

export default function Component({ data }: ComponentProps) {
  // Use provided data or fall back to defaults
  const content = data || defaultData;
  
  // Component renders using content
  return <div>...</div>;
}
```

---

## 🛡️ Error Handling

Use the `ComponentRenderer` wrapper for all sections:

```tsx
import ComponentRenderer from '@/components/utils/ComponentRenderer';

<ComponentRenderer
  componentName="Hero"
  data={heroData}
  fallback={<HeroSkeleton />}
>
  <Hero data={heroData} />
</ComponentRenderer>
```

The renderer will:
- ✅ Log missing or invalid data
- ✅ Display fallback on errors
- ✅ Track component rendering in development
- ✅ Provide helpful debugging information

---

## 📋 Component Data Specifications

See individual component documentation files:

- [Global Components](./GLOBAL_COMPONENTS.md)
- [Section Components](./SECTION_COMPONENTS.md)
- [UI Components](./UI_COMPONENTS.md)

---

## 🎯 Best Practices

### When Creating New Components:

1. **Define TypeScript interfaces** for all data structures
2. **Create default data** in a separate `defaults.ts` file
3. **Accept optional data prop** that falls back to defaults
4. **Add prop validation** and error boundaries
5. **Document data requirements** in component README
6. **Use ComponentRenderer** for error logging
7. **Export type definitions** for reuse

### When Using Components:

1. **Always provide data** from CMS or API when available
2. **Let defaults handle** development/preview mode
3. **Wrap sections** in ComponentRenderer for logging
4. **Check console** for data validation warnings
5. **Test with missing data** to verify fallbacks work

---

## 🔍 Debugging

### Enable Debug Mode:

```tsx
// In your environment variables
DEBUG_COMPONENTS=true
```

This will:
- Log all component renders
- Show data validation warnings
- Display prop types in console
- Highlight missing required fields

### Common Issues:

**Components not rendering:**
- Check ComponentRenderer logs
- Verify data structure matches interface
- Ensure required fields are provided

**Data not updating:**
- Clear Next.js cache
- Check if data prop is being passed
- Verify CMS connection

**Styling issues:**
- Check if SCSS modules are imported
- Verify className props are applied
- Use browser dev tools to inspect

---

## 📦 Migration from Hardcoded Data

Old pattern:
```tsx
// ❌ Old way - hardcoded
export default function Hero() {
  return <div>{hardcodedData}</div>;
}
```

New pattern:
```tsx
// ✅ New way - data-driven with fallback
import { defaultHeroData } from './defaults';

interface HeroProps {
  data?: HeroData;
}

export default function Hero({ data }: HeroProps) {
  const content = data || defaultHeroData;
  return <div>{content.title}</div>;
}
```

---

## 🚀 Next Steps

1. Review component organization
2. Check data type definitions
3. Test components with and without data
4. Set up CMS integration
5. Monitor ComponentRenderer logs
6. Update documentation as needed

---

**Last Updated:** February 12, 2026
