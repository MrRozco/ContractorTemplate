# 📚 Component System - Master Index

Welcome to the Component System documentation! This index will help you find what you need quickly.

---

## 🎯 Quick Start

**New to the system?** Start here:
1. Read [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - 5-minute overview
2. Run migration script: `./migrate-components.ps1`
3. Check [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md) for big picture

**Want to migrate?** Follow [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)

**Need data specs?** See component-specific guides below

---

## 📖 Documentation Files

### Core Guides

1. **[COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md)**
   - System overview
   - Data flow patterns
   - Error handling
   - Best practices
   - **Read this first** for understanding the system

2. **[MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)**
   - Step-by-step migration instructions
   - Folder structure changes
   - Import path updates
   - Migration script usage
   - **Use this** when organizing components

3. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)**
   - Quick reference card
   - Code templates
   - Common patterns
   - Debug checklist
   - **Print this** for desk reference

### Component Specifications

4. **[GLOBAL_COMPONENTS.md](./GLOBAL_COMPONENTS.md)**
   - Navbar data structure
   - Footer data structure
   - CMS mapping examples
   - **Reference** when working with global components

5. **[SECTION_COMPONENTS.md](./SECTION_COMPONENTS.md)**
   - All section component specs
   - Data structures
   - Required/optional fields
   - CMS examples
   - **Reference** when building page sections

6. **UI_COMPONENTS.md** (to be created)
   - Button, Card, Form components
   - Reusable UI element specs

---

## 🗂️ Component Organization

### Directory Structure

```
components/
├── global/              # Navbar, Footer
├── sections/            # Hero, ServicesGrid, ContactSection, etc.
├── ui/                  # Button, Card, etc.
├── utils/               # ComponentRenderer, helpers
└── [documentation]      # These guide files
```

### By Category

**Global Components** → [GLOBAL_COMPONENTS.md](./GLOBAL_COMPONENTS.md)
- Navbar
- Footer

**Section Components** → [SECTION_COMPONENTS.md](./SECTION_COMPONENTS.md)
- Hero
- ServicesGrid
- ProjectsSection
- ContactSection
- CTASection
- FAQSection
- StorySection
- Stats
- TeamGrid
- InfoSection
- MapSection
- BeforeAfterSlider
- FilterSection
- ContentSection
- ProjectsGrid

**UI Components**
- Button
- ServiceCard
- ProjectCard
- SectionHeader
- FAQItem
- And more...

---

## 🔧 Utilities & Tools

### TypeScript Types
**Location:** `../types/components.ts`

All data structure definitions:
- `NavbarData`, `FooterData`
- `HeroData`, `ServicesGridData`
- `ProjectData`, `ContactFormData`
- And more...

### Utility Components
**Location:** `utils/`

- **ComponentRenderer** - Error boundary and logger
  - Wraps components for error handling
  - Logs data validation issues
  - Provides fallback UI

### Helper Functions
**Location:** `../utils/`

- **iconMapper.ts** - Maps string icon names to Lucide components
  - `getIcon(name)` - Get icon component by name
  - `isValidIcon(name)` - Check if icon exists
  - `getAvailableIcons()` - List all available icons

---

## 🚀 Getting Started Workflow

### For New Components

1. **Choose category** (global/sections/ui)
2. **Create folder** with these files:
   ```
   ComponentName/
   ├── index.tsx
   ├── Component.module.scss
   ├── defaults.ts
   └── README.md
   ```
3. **Define TypeScript types** in `types/components.ts`
4. **Create default data** in `defaults.ts`
5. **Build component** accepting optional `data` prop
6. **Document** in README.md
7. **Test** with and without data

See [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for templates.

### For Existing Components

1. **Identify category** (global/sections/ui)
2. **Move to correct folder** using migration script
3. **Update imports** throughout codebase
4. **Add defaults.ts** file
5. **Update component** to accept data prop
6. **Add README.md** documentation
7. **Test** thoroughly

See [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) for details.

---

## 📋 Common Tasks

### I want to...

**Understand the system**
→ Read [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md)

**Migrate existing components**
→ Follow [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md)

**Create a new component**
→ Use templates in [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)

**Find data structure for a component**
→ Check [GLOBAL_COMPONENTS.md](./GLOBAL_COMPONENTS.md) or [SECTION_COMPONENTS.md](./SECTION_COMPONENTS.md)

**Debug a component**
→ Use ComponentRenderer and check console logs

**Map CMS data to component**
→ See CMS examples in component-specific docs

**Add a new icon**
→ Edit `utils/iconMapper.ts`

---

## 🐛 Troubleshooting

### Component not rendering
1. Check ComponentRenderer console logs
2. Verify data structure matches TypeScript interface
3. Ensure required fields are provided
4. Test with no data (should use defaults)

### Import errors
1. Check component was moved to correct folder
2. Update import path to new location
3. Verify `tsconfig.json` path aliases

### TypeScript errors
1. Check type definitions in `types/components.ts`
2. Ensure data structure matches interface
3. Add missing required fields

### Data not updating
1. Clear Next.js cache: `rm -rf .next`
2. Restart dev server
3. Check if data prop is being passed
4. Verify CMS connection

See individual component READMEs for specific issues.

---

## 📊 Data Flow

```
┌─────────────────────────────────────────────┐
│         CMS / Headless API                  │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│     Fetch Data (API route or Server)       │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│   Pass to Page (as props or server data)   │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│         Component Renderer                  │
│   - Wraps component                         │
│   - Validates data                          │
│   - Logs issues                             │
│   - Handles errors                          │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│           Component                         │
│   data = props.data || defaultData          │
└────────────────┬────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────┐
│         Render Content                      │
└─────────────────────────────────────────────┘
```

---

## ✅ Best Practices Checklist

When creating/updating components:

- [ ] TypeScript interfaces defined
- [ ] Default data file created
- [ ] Data prop is optional
- [ ] Component documented in README
- [ ] Wrapped in ComponentRenderer (for sections)
- [ ] Tested with data
- [ ] Tested without data (uses defaults)
- [ ] All required fields documented
- [ ] CMS mapping example provided
- [ ] No console errors/warnings

---

## 🎓 Learning Path

### Beginner
1. Read [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
2. Look at existing component examples
3. Create a simple UI component
4. Test with hardcoded data

### Intermediate
1. Read [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md)
2. Migrate an existing component
3. Add CMS data integration
4. Use ComponentRenderer

### Advanced
1. Read all documentation
2. Create complex section components
3. Optimize data fetching
4. Build custom CMS integrations
5. Extend the system

---

## 🔗 Related Files

- **Type Definitions:** `../types/components.ts`
- **Icon Mapper:** `../utils/iconMapper.ts`
- **Component Renderer:** `utils/ComponentRenderer.tsx`
- **Migration Script:** `migrate-components.ps1`
- **Hard-coded Data:** `../data/` (legacy, being phased out)

---

## 📞 Quick Links

| I need... | Go to... |
|-----------|----------|
| Overview | [COMPONENT_ARCHITECTURE.md](./COMPONENT_ARCHITECTURE.md) |
| Migration steps | [MIGRATION_GUIDE.md](./MIGRATION_GUIDE.md) |
| Quick reference | [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) |
| Global component specs | [GLOBAL_COMPONENTS.md](./GLOBAL_COMPONENTS.md) |
| Section component specs | [SECTION_COMPONENTS.md](./SECTION_COMPONENTS.md) |
| Type definitions | `../types/components.ts` |
| Code examples | Any component's README.md |

---

## 🎯 Success Metrics

You'll know the system is working when:

✅ Components render with CMS data  
✅ Components gracefully fall back to defaults  
✅ Console logs help debug data issues  
✅ No TypeScript errors  
✅ Easy to add new components  
✅ Non-technical users can update content via CMS  
✅ Developers can work efficiently

---

## 📅 Maintenance

Keep this documentation updated:

- **When adding components:** Update relevant docs
- **When changing data structures:** Update types and examples
- **When fixing bugs:** Document solutions
- **Quarterly:** Review and update examples

---

**Last Updated:** February 12, 2026

**Questions?** Check the documentation files or review existing component implementations for examples.

**Happy Building!** 🚀
