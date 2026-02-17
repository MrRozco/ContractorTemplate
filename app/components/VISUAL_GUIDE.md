# 📐 Component System Visual Guide

Visual diagrams to help understand the component system architecture.

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         HEADLESS CMS                                │
│  (Contentful, Strapi, Sanity, WordPress Headless, etc.)            │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ API Request
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      NEXT.JS API ROUTES                             │
│                   (Data Fetching Layer)                             │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Fetched Data
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          PAGE COMPONENT                             │
│  - Fetches data from CMS/API                                        │
│  - Passes data to sections                                          │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Component Data Props
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     COMPONENT RENDERER                              │
│  - Wraps components                                                 │
│  - Validates data                                                   │
│  - Logs issues                                                      │
│  - Handles errors                                                   │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Validated Data
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     SECTION COMPONENT                               │
│  const content = data || defaultData                                │
│  - Uses provided data OR                                            │
│  - Falls back to defaults                                           │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             │ Render Props
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      UI COMPONENTS                                  │
│  - Buttons, Cards, Icons, etc.                                      │
│  - Reusable elements                                                │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
                     Rendered HTML/CSS
```

---

## 📦 Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                         PAGES                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────┐ │
│  │   Home   │  │  About   │  │ Projects │  │  Contact  │ │
│  └─────┬────┘  └────┬─────┘  └────┬─────┘  └─────┬─────┘ │
└────────┼────────────┼─────────────┼──────────────┼────────┘
         │            │             │              │
         ▼            ▼             ▼              ▼
┌────────────────────────────────────────────────────────────┐
│                  GLOBAL COMPONENTS                         │
│  ┌───────────┐                           ┌───────────┐    │
│  │  Navbar   │  (appears on all pages)   │  Footer   │    │
│  └───────────┘                           └───────────┘    │
└────────────────────────────────────────────────────────────┘
         │
         ▼
┌────────────────────────────────────────────────────────────┐
│                 SECTION COMPONENTS                         │
│  ┌──────┐  ┌──────────────┐  ┌──────────────────┐        │
│  │ Hero │  │ ServicesGrid │  │ ProjectsSection  │        │
│  └──┬───┘  └──────┬───────┘  └────────┬─────────┘        │
│     │             │                    │                   │
│     │             ▼                    ▼                   │
│     │      ┌──────────────┐    ┌──────────────┐          │
│     │      │ SectionHeader│    │ ProjectsGrid │          │
│     │      └──────┬───────┘    └──────┬───────┘          │
└─────┼─────────────┼────────────────────┼──────────────────┘
      │             │                    │
      ▼             ▼                    ▼
┌────────────────────────────────────────────────────────────┐
│                   UI COMPONENTS                            │
│  ┌────────┐  ┌─────────────┐  ┌──────────────┐           │
│  │ Button │  │ ServiceCard │  │ ProjectCard  │           │
│  └────────┘  └─────────────┘  └──────────────┘           │
└────────────────────────────────────────────────────────────┘
```

---

## 📁 Folder Organization

```
components/
│
├── 🌐 global/                  # Layout components
│   ├── Navbar/
│   │   ├── index.tsx           ← Component code
│   │   ├── Navbar.module.scss  ← Styles
│   │   ├── defaults.ts         ← Default data
│   │   └── README.md           ← Documentation
│   └── Footer/
│       └── [same structure]
│
├── 📦 sections/                # Page sections
│   ├── Hero/
│   │   ├── index.tsx
│   │   ├── Hero.module.scss
│   │   ├── defaults.ts
│   │   └── README.md
│   ├── ServicesGrid/
│   ├── ProjectsSection/
│   └── [15 section components]
│
├── 🎨 ui/                      # Reusable UI
│   ├── Button/
│   │   ├── index.tsx
│   │   ├── Button.module.scss
│   │   └── README.md
│   ├── ServiceCard/
│   ├── ProjectCard/
│   └── [12 UI components]
│
├── 🔧 utils/                   # Utilities
│   └── ComponentRenderer.tsx
│
└── 📚 Documentation Files
    ├── README.md
    ├── COMPONENT_ARCHITECTURE.md
    ├── MIGRATION_GUIDE.md
    ├── QUICK_REFERENCE.md
    ├── GLOBAL_COMPONENTS.md
    └── SECTION_COMPONENTS.md
```

---

## 🔄 Data Flow Diagram

```
START
  │
  ▼
┌────────────────────────────┐
│ CMS Contains Content       │
│ - Text                     │
│ - Images                   │
│ - Settings                 │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ API Route Fetches Data     │
│ /api/content/hero          │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Page Component             │
│ const data = await fetch() │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Pass to Section            │
│ <Hero data={data} />       │
└────────────┬───────────────┘
             │
             ▼
┌────────────────────────────┐
│ Component Logic            │
│ const content = data ||    │
│   defaultData              │
└────────────┬───────────────┘
             │
             ├─── Has data ────────┐
             │                     ▼
             │             ┌────────────────┐
             │             │ Use CMS Data   │
             │             └────────┬───────┘
             │                      │
             ├─── No data ──────┐  │
             │                  ▼  │
             │         ┌──────────────────┐
             │         │ Use Default Data │
             │         └────────┬─────────┘
             │                  │
             ▼                  │
┌─────────────────────────────┐│
│ Render Component            ││
│ <section>                   ││
│   <h1>{content.title}</h1>  ││
│   <p>{content.desc}</p>     ││
│ </section>                  ││
└─────────────┬───────────────┘│
              │◄───────────────┘
              ▼
          END (Rendered)
```

---

## 🛠️ Component Pattern Workflow

```
1. DEFINE TYPES
   ┌──────────────────────────┐
   │ types/components.ts      │
   │                          │
   │ interface HeroData {     │
   │   title: string;         │
   │   description: string;   │
   │ }                        │
   └──────────┬───────────────┘
              │
              ▼
2. CREATE DEFAULTS
   ┌──────────────────────────┐
   │ defaults.ts              │
   │                          │
   │ export const default     │
   │ HeroData = {             │
   │   title: "Default",      │
   │   description: "..."     │
   │ }                        │
   └──────────┬───────────────┘
              │
              ▼
3. BUILD COMPONENT
   ┌──────────────────────────┐
   │ index.tsx                │
   │                          │
   │ function Hero({ data })  │
   │   const content =        │
   │     data || defaults     │
   │   return <section>...    │
   └──────────┬───────────────┘
              │
              ▼
4. DOCUMENT
   ┌──────────────────────────┐
   │ README.md                │
   │                          │
   │ # Hero Component         │
   │ ## Data Structure        │
   │ ## Usage                 │
   │ ## Examples              │
   └──────────┬───────────────┘
              │
              ▼
5. USE IN PAGE
   ┌──────────────────────────┐
   │ page.tsx                 │
   │                          │
   │ <ComponentRenderer>      │
   │   <Hero data={data} />   │
   │ </ComponentRenderer>     │
   └──────────────────────────┘
```

---

## 🔍 Error Handling Flow

```
Component Renders
      │
      ▼
┌──────────────────────┐
│ ComponentRenderer    │
│ Wraps Component      │
└──────┬───────────────┘
       │
       ├─── Error? ───┐
       │              ▼
       │         ┌──────────────────┐
       │         │ Catch Error      │
       │         │ Log to console   │
       │         └────┬─────────────┘
       │              │
       │              ▼
       │         ┌──────────────────┐
       │         │ Show Fallback UI │
       │         │ or Error Message │
       │         └──────────────────┘
       │
       ├─── No Data? ─┐
       │              ▼
       │         ┌──────────────────┐
       │         │ Log Warning      │
       │         │ "Using defaults" │
       │         └────┬─────────────┘
       │              │
       │              ▼
       │         ┌──────────────────┐
       │         │ Component uses   │
       │         │ default data     │
       │         └────┬─────────────┘
       │              │
       ▼              ▼
   ┌─────────────────────┐
   │ Render Component    │
   │ Successfully        │
   └─────────────────────┘
```

---

## 📱 Responsive Component Pattern

```
Mobile          Tablet          Desktop
┌──────┐       ┌────────────┐   ┌──────────────────┐
│Hero  │       │   Hero     │   │      Hero        │
│      │       │            │   │                  │
│Title │       │   Title    │   │   Title   [CTA]  │
│      │       │            │   │                  │
│Desc  │       │   Desc     │   │   Description    │
│      │       │            │   │                  │
│[CTA] │       │   [CTA]    │   │   [Image]        │
└──────┘       └────────────┘   └──────────────────┘

  Same Component, Same Data
  Different Layouts via CSS
```

---

## 🎨 Styling System Integration

```
┌─────────────────────────────────────────────────┐
│            IDENTITY SYSTEM                      │
│   (Visual Customization)                        │
│                                                 │
│   styles/identity/_theme-config.scss            │
│   ├── Colors                                    │
│   ├── Fonts                                     │
│   ├── Spacing                                   │
│   └── Buttons                                   │
└───────────────────┬─────────────────────────────┘
                    │
                    │ Variables
                    ▼
┌─────────────────────────────────────────────────┐
│         COMPONENT STYLES                        │
│   (Component-specific styling)                  │
│                                                 │
│   Hero.module.scss                              │
│   ├── Uses theme variables                      │
│   ├── Component structure                       │
│   └── Responsive rules                          │
└───────────────────┬─────────────────────────────┘
                    │
                    │ Applied Classes
                    ▼
┌─────────────────────────────────────────────────┐
│         COMPONENT DATA                          │
│   (Content from CMS)                            │
│                                                 │
│   { title, description, image }                 │
└───────────────────┬─────────────────────────────┘
                    │
                    ▼
              RENDERED OUTPUT
```

---

## 🔐 Type Safety Flow

```
TypeScript Interfaces
       ↓
┌──────────────────┐
│ HeroData {       │
│   title: string  │
│   desc: string   │
│ }                │
└─────┬────────────┘
      │
      ├─── IDE Autocomplete
      ├─── Compile-time checks
      └─── Runtime validation
      │
      ▼
┌──────────────────┐
│ Component Props  │
│ data?: HeroData  │
└─────┬────────────┘
      │
      ▼
   Type-safe usage!
```

---

## 📊 Development Workflow

```
1. Design Component
   └─► Define what it needs
   
2. Create Types
   └─► Add to types/components.ts
   
3. Create Defaults
   └─► Add defaults.ts file
   
4. Build Component
   ├─► Accept data prop
   ├─► Use data || defaults
   └─► Add TypeScript types
   
5. Add Styles
   └─► Create .module.scss
   
6. Document
   └─► Create README.md
   
7. Test
   ├─► Test with data
   ├─► Test without data
   └─► Test edge cases
   
8. Integrate
   └─► Use in pages
```

---

## 🚀 Deployment Checklist

```
Local Development
  ├─► Components work
  ├─► No TypeScript errors
  ├─► Defaults display correctly
  └─► Console logs are clean
       │
       ▼
Staging
  ├─► CMS integration works
  ├─► Data updates reflect
  ├─► Error handling works
  └─► Performance is good
       │
       ▼
Production
  ├─► All features tested
  ├─► No console errors
  ├─► SEO optimized
  └─► Monitoring enabled
       │
       ▼
     LIVE! 🎉
```

---

## 💡 Quick Decision Tree

```
Need to add content?
  ├─ Yes → Update via CMS
  └─ No
      │
      └─► Need to change design?
          ├─ Yes → Edit identity/_theme-config.scss
          └─ No
              │
              └─► Need to change structure?
                  ├─ Yes → Modify component code
                  └─ No → You're all set! ✅
```

---

**Use these diagrams as reference when working with the component system!**

Last Updated: February 12, 2026
