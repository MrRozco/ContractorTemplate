# Navbar Component

Site-wide navigation bar with logo, menu items, contact information, and call-to-action button.

---

## 📊 Data Structure

```typescript
interface NavbarData {
  logo: {
    primary: string;          // Primary logo text
    accent: string;           // Accent logo text
  };
  contact: {
    phone: string;            // Phone number
    email: string;            // Email address
  };
  hours: string;              // Business hours text
  menuItems: Array<{          // Navigation menu items
    label: string;
    href: string;
  }>;
  ctaButton: {                // Call-to-action button
    label: string;
    href: string;
  };
}
```

---

## ✅ Required Fields

- `logo.primary` - Primary logo text
- `logo.accent` - Accent logo text
- `contact.phone` - Phone number
- `contact.email` - Email address
- `hours` - Business hours text
- `menuItems` - Navigation menu items array
- `ctaButton.label` - CTA button label
- `ctaButton.href` - CTA button link

---

## 📋 Optional Fields

All fields are required for the Navbar component, but can use default values.

---

## 💻 Usage

### With CMS Data

```tsx
import Navbar from '@/components/global/Navbar';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const navbarData = {
  logo: {
    primary: 'BUILD',
    accent: 'CO'
  },
  contact: {
    phone: '+1 (234) 567-890',
    email: 'info@construction.com'
  },
  hours: 'Mon - Sat: 8:00 AM - 6:00 PM',
  menuItems: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ],
  ctaButton: {
    label: 'Get Quote',
    href: '/contact'
  }
};

<ComponentRenderer componentName="Navbar" data={navbarData}>
  <Navbar />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
<ComponentRenderer componentName="Navbar">
  <Navbar />
</ComponentRenderer>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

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

---

## 🎯 Key Features

- **Responsive Design** - Mobile menu with hamburger toggle
- **Top Bar** - Contact information and business hours
- **Sticky Header** - Optional sticky navigation
- **Mobile Optimized** - Collapsible menu for mobile devices
- **CTA Integration** - Prominent call-to-action button
- **Accessibility** - Keyboard navigation and ARIA labels

---

## 🔧 Customization

The Navbar component can be styled through:
- CSS Module: `Navbar.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Available sections:
- Top bar with contact info
- Main navigation with logo
- Desktop menu
- Mobile menu (hamburger)
- CTA button

---

## 🎨 Variants

The navbar supports:
- **Standard** - Default navigation style
- **Transparent** - Overlay on hero sections
- **Sticky** - Fixed position on scroll
