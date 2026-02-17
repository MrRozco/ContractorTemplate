# 🚀 Quick Reference Card - Component Data Pattern

Print this out or bookmark for quick reference when working with components!

---

## 📋 Standard Component Pattern

```tsx
// 1. Import types and defaults
import type { ComponentData } from '@/types/components';
import { defaultComponentData } from './defaults';
import styles from './Component.module.scss';

// 2. Define props interface
interface ComponentProps {
  data?: ComponentData;  // Optional data from CMS
}

// 3. Component with fallback
export default function Component({ data }: ComponentProps) {
  // Use provided data or fall back to defaults
  const content = data || defaultComponentData;
  
  // Render using content
  return (
    <section className={styles.component}>
      <h2>{content.title}</h2>
      <p>{content.description}</p>
    </section>
  );
}
```

---

## 📁 File Structure Template

```
ComponentName/
├── index.tsx              # Main component
├── Component.module.scss  # Styles
├── defaults.ts            # Default/fallback data
└── README.md              # Documentation
```

---

## 🎯 defaults.ts Template

```typescript
import type { ComponentData } from '@/types/components';

export const defaultComponentData: ComponentData = {
  title: 'Default Title',
  description: 'Default description',
  // ... other required fields
};
```

---

## 📝 Component README Template

```markdown
# ComponentName

Brief description of what this component does.

## Data Structure

\`\`\`typescript
interface ComponentData {
  field1: string;        // Description
  field2: string;        // Description
  field3?: boolean;      // Optional field
}
\`\`\`

## Required Fields
- ✅ field1
- ✅ field2

## Optional Fields
- field3 (default: false)

## Usage

\`\`\`tsx
import Component from '@/components/sections/Component';

// With data
<Component data={componentData} />

// Without data (uses defaults)
<Component />
\`\`\`

## CMS Example

\`\`\`json
{
  "field1": "value",
  "field2": "value"
}
\`\`\`
```

---

## 🛡️ Using ComponentRenderer

```tsx
import ComponentRenderer from '@/components/utils/ComponentRenderer';
import Component from '@/components/sections/Component';

<ComponentRenderer
  componentName="Component"
  data={componentData}
  fallback={<ComponentSkeleton />}  // Optional
>
  <Component data={componentData} />
</ComponentRenderer>
```

---

## 🔍 Debug Checklist

When component doesn't work:

1. **Check console** - Look for ComponentRenderer warnings
2. **Verify data structure** - Does it match the TypeScript interface?
3. **Check required fields** - Are all required fields provided?
4. **Test without data** - Does it fall back to defaults?
5. **Check imports** - Are paths correct after migration?

---

## 📊 Data Flow

```
CMS/API
  ↓
Fetch Data
  ↓
Pass to Component as 'data' prop
  ↓
Component uses data || defaults
  ↓
Render
```

---

## 🎨 Component Categories

### Global
Layout elements (Navbar, Footer)
**Path:** `@/components/global/ComponentName`

### Sections
Page sections (Hero, ServicesGrid, etc.)
**Path:** `@/components/sections/ComponentName`

### UI
Reusable elements (Button, Card, etc.)
**Path:** `@/components/ui/ComponentName`

---

## ⚡ Quick Commands

```bash
# Create new component with defaults
npx create-component ComponentName --type=section

# Run type checking
npm run type-check

# Clear Next.js cache
rm -rf .next && npm run dev
```

---

## 🔑 Key Points to Remember

✅ **Always** provide TypeScript types
✅ **Always** create defaults.ts
✅ **Always** make data prop optional
✅ **Always** use ComponentRenderer for sections
✅ **Always** document required vs optional fields
✅ **Always** test with and without data

❌ **Never** use hardcoded data directly in components
❌ **Never** make data prop required (breaks development)
❌ **Never** modify data from props
❌ **Never** forget to update imports after moving components

---

## 📞 Quick Links

- [Full Architecture](./COMPONENT_ARCHITECTURE.md)
- [Global Components](./GLOBAL_COMPONENTS.md)
- [Section Components](./SECTION_COMPONENTS.md)
- [Migration Guide](./MIGRATION_GUIDE.md)
- [Type Definitions](../types/components.ts)

---

## 💡 Pro Tips

1. **Use TypeScript** - It catches errors before runtime
2. **Test defaults first** - Build component with hardcoded defaults
3. **Then add CMS** - Connect to CMS after component works
4. **Log everything** - ComponentRenderer helps debug
5. **Keep it simple** - One component, one purpose

---

**Print this card and keep it handy!** 📌

Last Updated: February 12, 2026
