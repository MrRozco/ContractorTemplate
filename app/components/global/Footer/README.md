# Footer Component

Site-wide footer with company information, navigation links, services, contact details, and social media links.

---

## 📊 Data Structure

```typescript
interface FooterData {
  logo: {
    primary: string;          // Primary logo text
    accent: string;           // Accent logo text
  };
  description: string;        // Company description
  contact: {
    address: string;          // Physical address
    phone: string;            // Phone number
    email: string;            // Email address
  };
  links: {
    company: Array<{          // Company navigation links
      label: string;
      href: string;
    }>;
    services: Array<{         // Service links
      label: string;
      href: string;
    }>;
  };
  socialMedia: Array<{        // Social media links
    platform: string;
    url: string;
    icon?: ReactNode;
  }>;
  copyright: string;          // Copyright text
}
```

---

## ✅ Required Fields

- `logo.primary` - Primary logo text
- `logo.accent` - Accent logo text
- `description` - Company description
- `contact.address` - Physical address
- `contact.phone` - Phone number
- `contact.email` - Email address
- `copyright` - Copyright text

---

## 📋 Optional Fields

- `links.company` - Array of company navigation links
  - Default: Home, About, Projects, Contact links

- `links.services` - Array of service links
  - Default: Service categories

- `socialMedia` - Array of social media links
  - Default: Facebook, Twitter, Instagram, LinkedIn

---

## 💻 Usage

### With CMS Data

```tsx
import Footer from '@/components/global/Footer';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const footerData = {
  logo: {
    primary: 'BUILD',
    accent: 'CO'
  },
  description: 'Your trusted construction partner',
  contact: {
    address: '123 Main St, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@buildco.com'
  },
  links: {
    company: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' }
    ],
    services: [
      { label: 'Construction', href: '/services/construction' }
    ]
  },
  socialMedia: [
    { platform: 'Facebook', url: 'https://facebook.com/buildco' }
  ],
  copyright: '© 2024 BuildCo. All rights reserved.'
};

<ComponentRenderer componentName="Footer" data={footerData}>
  <Footer />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
<ComponentRenderer componentName="Footer">
  <Footer />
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
  "description": "Leading construction company since 1990",
  "contact": {
    "address": "123 Construction Ave, Builder City, BC 12345",
    "phone": "+1 (234) 567-890",
    "email": "info@construction.com"
  },
  "links": {
    "company": [
      { "label": "Home", "href": "/" },
      { "label": "About Us", "href": "/about" }
    ],
    "services": [
      { "label": "General Construction", "href": "#" }
    ]
  },
  "socialMedia": [
    { "platform": "Facebook", "url": "https://facebook.com/buildco" }
  ],
  "copyright": "© 2024 BuildCo. All rights reserved."
}
```

---

## 🎯 Key Features

- **Responsive Design** - Adapts to all screen sizes
- **SEO Optimized** - Proper semantic HTML structure
- **Accessibility** - ARIA labels and keyboard navigation
- **Social Integration** - Easy social media linking
- **Flexible Links** - Multiple link sections for organization

---

## 🔧 Customization

The Footer component can be styled through:
- CSS Module: `Footer.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Available sections:
- Logo and description
- Quick links
- Services list
- Contact information
- Social media icons
- Copyright notice
