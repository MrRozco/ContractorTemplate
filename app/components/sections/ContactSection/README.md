# ContactSection Component

Complete contact section with contact information display and integrated contact form.

---

## 📊 Data Structure

```typescript
interface ContactInfoItem {
  icon: LucideIcon;           // Icon component from lucide-react
  title: string;              // Contact item title
  content: React.ReactNode;   // Contact details (can include JSX)
}

interface ContactSectionProps {
  title: string;              // Section title
  description: string;        // Section description
  contactItems: ContactInfoItem[];  // Array of contact info items
  background?: 'white' | 'gray';    // Background color variant
}
```

---

## ✅ Required Fields

- `title` - Section heading
- `description` - Section description text
- `contactItems` - Array of contact information items
  - Each item requires:
    - `icon` - Lucide icon component
    - `title` - Contact method title
    - `content` - Contact details (ReactNode)

---

## 📋 Optional Fields

- `background` - Background color variant
  - Options: `'white'` | `'gray'`
  - Default: `'white'`

---

## 💻 Usage

### With CMS Data

```tsx
import ContactSection from '@/components/sections/ContactSection';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactData = {
  title: 'Get In Touch',
  description: 'We\'d love to hear from you',
  contactItems: [
    {
      icon: Phone,
      title: 'Phone',
      content: <a href="tel:+1234567890">+1 (234) 567-890</a>
    },
    {
      icon: Mail,
      title: 'Email',
      content: <a href="mailto:info@company.com">info@company.com</a>
    }
  ],
  background: 'white'
};

<ContactSection 
  title={contactData.title}
  description={contactData.description}
  contactItems={contactData.contactItems}
  background={contactData.background}
/>
```

### Without Data (Uses Defaults)

```tsx
import { defaultContactSectionData } from '@/components/sections/ContactSection/defaults';

<ContactSection 
  title={defaultContactSectionData.title}
  description={defaultContactSectionData.description}
  contactItems={defaultContactSectionData.contactItems}
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "title": "Get In Touch",
  "description": "Have a project in mind? Contact us today.",
  "contactItems": [
    {
      "icon": "Phone",
      "title": "Phone",
      "content": "+1 (234) 567-890"
    },
    {
      "icon": "Mail",
      "title": "Email",
      "content": "info@construction.com"
    },
    {
      "icon": "MapPin",
      "title": "Address",
      "content": "123 Construction Ave, Builder City"
    },
    {
      "icon": "Clock",
      "title": "Business Hours",
      "content": "Mon-Fri: 8AM-6PM"
    }
  ],
  "background": "white"
}
```

**Note:** Icons need to be mapped from strings to actual Lucide components using an icon mapper utility.

---

## 🎯 Key Features

- **Two-Column Layout** - Contact info on left, form on right
- **Integrated Form** - Built-in ContactForm component
- **Icon Support** - Uses Lucide React icons
- **Flexible Content** - ReactNode support for rich content
- **Responsive** - Stacks on mobile devices
- **Background Options** - White or gray variants

---

## 🔧 Customization

The ContactSection component can be styled through:
- CSS Module: `ContactSection.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Includes:
- ContactInfo component for displaying contact details
- ContactForm component for message submission
- Responsive grid layout

---

## 📝 Related Components

- **ContactInfo** - Displays contact information items
- **ContactForm** - Handles form submission
- Uses both as sub-components

---

## 💡 Usage Tips

1. Keep contactItems array to 3-4 items for best layout
2. Use phone/email/address/hours as standard items
3. Content can be simple text or JSX with links
4. Icon names must match Lucide React icon names
