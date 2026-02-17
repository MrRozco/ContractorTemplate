# 🌐 Global Components Data Guide

Global components appear across all pages (layout elements).

---

## 📍 Navbar

**Location:** `components/global/Navbar/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface NavbarData {
  logo: {
    primary: string;      // Main part of logo
    accent: string;       // Accent part of logo
  };
  contact: {
    phone: string;        // Phone number (with country code)
    email: string;        // Contact email
  };
  hours: string;          // Business hours text
  menuItems: Array<{
    label: string;        // Menu item text
    href: string;         // Link destination
  }>;
  ctaButton: {
    label: string;        // CTA button text
    href: string;         // CTA button link
  };
}
```

### Required Fields
- ✅ `logo.primary`
- ✅ `logo.accent`
- ✅ `menuItems` (at least one item)

### Optional Fields
- `contact.phone`
- `contact.email`
- `hours`
- `ctaButton`

### CMS Mapping Example

```json
{
  "logo": {
    "primary": "BUILD",
    "accent": "CO"
  },
  "contact": {
    "phone": "+1 (234) 567-890",
    "email": "info@construction.com"
  },
  "hours": "Mon - Sat: 8:00 AM - 6:00 PM",
  "menuItems": [
    { "label": "Home", "href": "/" },
    { "label": "About", "href": "/about" },
    { "label": "Projects", "href": "/projects" },
    { "label": "Contact", "href": "/contact" }
  ],
  "ctaButton": {
    "label": "Get Quote",
    "href": "/contact"
  }
}
```

### Usage

```tsx
import Navbar from '@/components/global/Navbar';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

// With CMS data
<ComponentRenderer componentName="Navbar" data={navbarData}>
  <Navbar data={navbarData} />
</ComponentRenderer>

// Without data (uses defaults)
<ComponentRenderer componentName="Navbar">
  <Navbar />
</ComponentRenderer>
```

---

## 🦶 Footer

**Location:** `components/global/Footer/`
**Default Data:** `defaults.ts`

### Data Structure

```typescript
interface FooterData {
  logo: {
    primary: string;
    accent: string;
  };
  description: string;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  links: {
    company: Array<{ label: string; href: string }>;
    services: Array<{ label: string; href: string }>;
  };
  socialMedia: Array<{
    platform: string;     // 'facebook', 'twitter', 'linkedin', 'instagram'
    url: string;
  }>;
  copyright: string;
}
```

### Required Fields
- ✅ `logo.primary`
- ✅ `logo.accent`
- ✅ `copyright`

### Optional Fields
- `description`
- `contact.*`
- `links.*`
- `socialMedia`

### CMS Mapping Example

```json
{
  "logo": {
    "primary": "BUILD",
    "accent": "CO"
  },
  "description": "Professional construction services with over 30 years of experience.",
  "contact": {
    "address": "123 Main Street, City, State 12345",
    "phone": "+1 (234) 567-890",
    "email": "info@construction.com"
  },
  "links": {
    "company": [
      { "label": "About Us", "href": "/about" },
      { "label": "Our Team", "href": "/about#team" },
      { "label": "Careers", "href": "/careers" }
    ],
    "services": [
      { "label": "Construction", "href": "/services/construction" },
      { "label": "Renovation", "href": "/services/renovation" },
      { "label": "Design", "href": "/services/design" }
    ]
  },
  "socialMedia": [
    { "platform": "facebook", "url": "https://facebook.com/..." },
    { "platform": "linkedin", "url": "https://linkedin.com/..." }
  ],
  "copyright": "© 2026 BuildCo. All rights reserved."
}
```

### Usage

```tsx
import Footer from '@/components/global/Footer';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

<ComponentRenderer componentName="Footer" data={footerData}>
  <Footer data={footerData} />
</ComponentRenderer>
```

---

## 🔍 Common Issues

### Navbar not showing menu items
**Cause:** `menuItems` array is empty or undefined  
**Fix:** Ensure at least one menu item is provided

### Footer social icons not appearing
**Cause:** Invalid `platform` value  
**Fix:** Use supported platforms: facebook, twitter, linkedin, instagram

### Links not working
**Cause:** Invalid `href` values  
**Fix:** Ensure all hrefs start with `/` for internal links or `https://` for external

---

## 📝 Testing Checklist

- [ ] Component renders without data (uses defaults)
- [ ] Component renders with partial data
- [ ] Component renders with complete CMS data
- [ ] All links are functional
- [ ] Mobile menu works (Navbar)
- [ ] Social icons display correctly (Footer)
- [ ] No console errors or warnings

---

**Last Updated:** February 12, 2026
