# 📦 Component Organization & Migration Guide

This guide explains how to organize components and migrate to the new structure.

---

## 🗂️ New Folder Structure

```
components/
├── global/              # Layout components (Navbar, Footer)
│   ├── Navbar/
│   │   ├── index.tsx
│   │   ├── Navbar.module.scss
│   │   ├── defaults.ts
│   │   └── README.md
│   └── Footer/
│       ├── index.tsx
│       ├── Footer.module.scss
│       ├── defaults.ts
│       └── README.md
│
├── sections/            # Page sections
│   ├── Hero/
│   ├── ServicesGrid/
│   ├── ProjectsSection/
│   ├── ContactSection/
│   ├── CTASection/
│   ├── FAQSection/
│   ├── StorySection/
│   ├── Stats/
│   ├── TeamGrid/
│   ├── InfoSection/
│   ├── MapSection/
│   ├── BeforeAfterSlider/
│   ├── FilterSection/
│   ├── ContentSection/
│   └── ProjectsGrid/
│
├── ui/                  # Reusable UI elements
│   ├── Button/
│   ├── ServiceCard/
│   ├── ProjectCard/
│   ├── ProjectDetailCard/
│   ├── SectionHeader/
│   ├── FAQItem/
│   ├── TeamMember/
│   ├── InfoCard/
│   ├── FeatureList/
│   ├── FilterButtons/
│   ├── ContactForm/
│   └── ContactInfo/
│
└── utils/               # Utility components
    ├── ComponentRenderer.tsx
    └── [other utilities]
```

---

## 🚀 Migration Steps

### Step 1: Move Components to Correct Folders

**Global Components** (move to `global/`):
```bash
# Navbar
mv components/Navbar components/global/Navbar

# Footer
mv components/Footer components/global/Footer
```

**Section Components** (move to `sections/`):
```bash
# All major sections
mv components/Hero components/sections/Hero
mv components/ServicesGrid components/sections/ServicesGrid
mv components/ProjectsSection components/sections/ProjectsSection
mv components/ContactSection components/sections/ContactSection
mv components/CTASection components/sections/CTASection
mv components/FAQSection components/sections/FAQSection
mv components/StorySection components/sections/StorySection
mv components/Stats components/sections/Stats
mv components/TeamGrid components/sections/TeamGrid
mv components/InfoSection components/sections/InfoSection
mv components/MapSection components/sections/MapSection
mv components/BeforeAfterSlider components/sections/BeforeAfterSlider
mv components/FilterSection components/sections/FilterSection
mv components/ContentSection components/sections/ContentSection
mv components/ProjectsGrid components/sections/ProjectsGrid
```

**UI Components** (move to `ui/`):
```bash
# Small reusable components
mv components/Button components/ui/Button
mv components/ServiceCard components/ui/ServiceCard
mv components/ProjectCard components/ui/ProjectCard
mv components/ProjectDetailCard components/ui/ProjectDetailCard
mv components/SectionHeader components/ui/SectionHeader
mv components/FAQItem components/ui/FAQItem
mv components/TeamMember components/ui/TeamMember
mv components/InfoCard components/ui/InfoCard
mv components/FeatureList components/ui/FeatureList
mv components/FilterButtons components/ui/FilterButtons
mv components/ContactForm components/ui/ContactForm
mv components/ContactInfo components/ui/ContactInfo
```

### Step 2: Update Import Paths

After moving components, update imports throughout the codebase:

**Before:**
```tsx
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import Navbar from '@/components/Navbar';
```

**After:**
```tsx
import Hero from '@/components/sections/Hero';
import Button from '@/components/ui/Button';
import Navbar from '@/components/global/Navbar';
```

### Step 3: Add defaults.ts to Each Component

Create a `defaults.ts` file in each component folder:

```typescript
// components/sections/Hero/defaults.ts
import type { HeroData } from '@/types/components';

export const defaultHeroData: HeroData = {
  title: 'Default Title',
  description: 'Default description',
  variant: 'medium'
};
```

### Step 4: Update Component to Use Data Prop

Update each component to accept optional data prop:

```tsx
import type { HeroData } from '@/types/components';
import { defaultHeroData } from './defaults';

interface HeroProps {
  data?: HeroData;
}

export default function Hero({ data }: HeroProps) {
  const content = data || defaultHeroData;
  
  return (
    <section>
      <h1>{content.title}</h1>
      <p>{content.description}</p>
    </section>
  );
}
```

### Step 5: Create Component README

Add a README.md to each component explaining its usage:

```markdown
# Component Name

Brief description

## Props

### `data` (optional)
Data from CMS. Falls back to defaults if not provided.

## Usage

\`\`\`tsx
import Component from '@/components/sections/Component';

<Component data={componentData} />
\`\`\`

## Required Fields
- field1
- field2

## Optional Fields
- field3
```

---

## 🔄 Quick Migration Script

Use this PowerShell script to move components:

```powershell
# Save as: migrate-components.ps1

# Create directories
New-Item -ItemType Directory -Force -Path "components/global"
New-Item -ItemType Directory -Force -Path "components/sections"
New-Item -ItemType Directory -Force -Path "components/ui"

# Move global components
$global = @("Navbar", "Footer")
foreach ($comp in $global) {
    if (Test-Path "components/$comp") {
        Move-Item "components/$comp" "components/global/$comp"
        Write-Host "✓ Moved $comp to global/"
    }
}

# Move section components
$sections = @(
    "Hero", "ServicesGrid", "ProjectsSection", "ContactSection",
    "CTASection", "FAQSection", "StorySection", "Stats",
    "TeamGrid", "InfoSection", "MapSection", "BeforeAfterSlider",
    "FilterSection", "ContentSection", "ProjectsGrid"
)
foreach ($comp in $sections) {
    if (Test-Path "components/$comp") {
        Move-Item "components/$comp" "components/sections/$comp"
        Write-Host "✓ Moved $comp to sections/"
    }
}

# Move UI components
$ui = @(
    "Button", "ServiceCard", "ProjectCard", "ProjectDetailCard",
    "SectionHeader", "FAQItem", "TeamMember", "InfoCard",
    "FeatureList", "FilterButtons", "ContactForm", "ContactInfo"
)
foreach ($comp in $ui) {
    if (Test-Path "components/$comp") {
        Move-Item "components/$comp" "components/ui/$comp"
        Write-Host "✓ Moved $comp to ui/"
    }
}

Write-Host "`n✅ Migration complete!"
```

Run with:
```bash
cd frontend/app
./migrate-components.ps1
```

---

## 📝 Import Path Aliases

Add these to your `tsconfig.json` for easier imports:

```json
{
  "compilerOptions": {
    "paths": {
      "@/components/*": ["./app/components/*"],
      "@/components/global/*": ["./app/components/global/*"],
      "@/components/sections/*": ["./app/components/sections/*"],
      "@/components/ui/*": ["./app/components/ui/*"],
      "@/types/*": ["./app/types/*"],
      "@/utils/*": ["./app/utils/*"]
    }
  }
}
```

Then use:
```tsx
import Navbar from '@/components/global/Navbar';
import Hero from '@/components/sections/Hero';
import Button from '@/components/ui/Button';
```

---

## ✅ Verification Checklist

After migration:

- [ ] All components moved to correct folders
- [ ] All imports updated throughout the codebase
- [ ] Each component has `defaults.ts`
- [ ] Each component accepts `data` prop
- [ ] Each component has README.md
- [ ] Type definitions added to `types/components.ts`
- [ ] No TypeScript errors
- [ ] All pages still render correctly
- [ ] Components work with and without data
- [ ] Console shows no unexpected warnings

---

## 🐛 Common Issues

### Import errors after moving
**Fix:** Update all import statements to use new paths

### TypeScript can't find types
**Fix:** Check `tsconfig.json` paths configuration

### Components not rendering
**Fix:** Verify ComponentRenderer is wrapping sections

### Data not updating
**Fix:** Clear Next.js cache: `rm -rf .next && npm run dev`

---

## 📞 Need Help?

Refer to:
- [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md) - Overall architecture
- [GLOBAL_COMPONENTS.md](./GLOBAL_COMPONENTS.md) - Global component specs
- [SECTION_COMPONENTS.md](./SECTION_COMPONENTS.md) - Section component specs

---

**Last Updated:** February 12, 2026
