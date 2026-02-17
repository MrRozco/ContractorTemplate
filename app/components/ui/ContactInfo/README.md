# ContactInfo Component

Display contact information items with icons in a clean, organized layout.

---

## 📊 Data Structure

```typescript
interface ContactInfoItem {
  icon: LucideIcon;           // Icon component from lucide-react
  title: string;              // Contact method title
  content: React.ReactNode;   // Contact details (can include JSX)
}

interface ContactInfoProps {
  items: ContactInfoItem[];   // Array of contact info items
}
```

---

## ✅ Required Fields

- `items` - Array of contact information objects
  - Each item requires:
    - `icon` - Lucide React icon component
    - `title` - Contact method title (e.g., "Phone", "Email")
    - `content` - Contact details (ReactNode for flexibility)

---

## 📋 Optional Fields

None - all fields are required in the data structure.

---

## 💻 Usage

### With CMS Data

```tsx
import ContactInfo from '@/components/ui/ContactInfo';
import { Phone, Mail, MapPin } from 'lucide-react';

const contactItems = [
  {
    icon: Phone,
    title: 'Phone',
    content: <a href="tel:+1234567890">+1 (234) 567-890</a>
  },
  {
    icon: Mail,
    title: 'Email',
    content: <a href="mailto:info@company.com">info@company.com</a>
  },
  {
    icon: MapPin,
    title: 'Address',
    content: <>123 Main St<br />City, State 12345</>
  }
];

<ContactInfo items={contactItems} />
```

### Without Data (Uses Defaults)

```tsx
import { defaultContactInfoData } from '@/components/ui/ContactInfo/defaults';

<ContactInfo items={defaultContactInfoData.items} />
```

### In ContactSection

```tsx
// ContactInfo is used within ContactSection
import ContactSection from '@/components/sections/ContactSection';

<ContactSection {...contactSectionData} />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "items": [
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
      "content": "123 Construction Ave, Builder City, BC 12345"
    },
    {
      "icon": "Clock",
      "title": "Business Hours",
      "content": "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM"
    }
  ]
}
```

**Note:** Icons need to be mapped from strings to Lucide React components. Content can be simple strings or formatted with HTML/JSX.

---

## 🎯 Key Features

- **Icon-Based Design** - Visual icons for each contact method
- **Flexible Content** - ReactNode support for rich formatting
- **Clickable Links** - Phone and email as clickable links
- **Multi-Line Support** - Line breaks for addresses and hours
- **Responsive** - Stacks vertically on mobile

---

## 🔧 Customization

The ContactInfo component can be styled through:
- CSS Module: `ContactInfo.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Layout:
- Vertical list of contact items
- Icon box on left
- Title and content on right

---

## 💡 Usage Tips

1. **Standard Items** - Phone, Email, Address, Hours
2. **Keep it concise** - 3-5 items maximum
3. **Use links** - Make phone/email clickable
4. **Format addresses** - Use line breaks for readability
5. **Update regularly** - Keep hours and contact info current

---

## 📋 Common Contact Items

### Phone
```tsx
{
  icon: Phone,
  title: 'Phone',
  content: <a href="tel:+1234567890">+1 (234) 567-890</a>
}
```

### Email
```tsx
{
  icon: Mail,
  title: 'Email',
  content: <a href="mailto:info@company.com">info@company.com</a>
}
```

### Address
```tsx
{
  icon: MapPin,
  title: 'Address',
  content: <>123 Main Street<br />City, State 12345</>
}
```

### Business Hours
```tsx
{
  icon: Clock,
  title: 'Business Hours',
  content: <>Mon-Fri: 8AM-6PM<br />Sat: 9AM-4PM<br />Sun: Closed</>
}
```

### Social Media (Optional)
```tsx
{
  icon: Share2,
  title: 'Follow Us',
  content: <>
    <a href="https://facebook.com/company">Facebook</a><br />
    <a href="https://instagram.com/company">Instagram</a>
  </>
}
```

---

## 🎨 Icon Options

Common Lucide icons for contact info:
- `Phone` - Phone numbers
- `Mail` - Email addresses
- `MapPin` - Physical addresses
- `Clock` - Business hours
- `MessageSquare` - Live chat
- `Globe` - Website
- `Share2` - Social media

---

## ♿ Accessibility

- Semantic HTML structure
- Proper link attributes (tel:, mailto:)
- Icon + text for clarity
- High contrast for readability
- Screen reader friendly
- Keyboard navigable links

---

## 📱 Responsive Behavior

- **Desktop**: Vertical list with icons on left
- **Mobile**: Same layout, full width
- Icons maintain consistent size

---

## 🔗 Link Formats

### Phone Links
```html
<a href="tel:+11234567890">+1 (123) 456-7890</a>
```

### Email Links
```html
<a href="mailto:info@company.com">info@company.com</a>
```

### SMS Links (Optional)
```html
<a href="sms:+11234567890">Text Us</a>
```

---

## 📝 Content Formatting

Use JSX for multi-line content:

```tsx
content: (
  <>
    Line 1
    <br />
    Line 2
    <br />
    Line 3
  </>
)
```

Or simple strings for single-line content:

```tsx
content: "Single line text"
```
