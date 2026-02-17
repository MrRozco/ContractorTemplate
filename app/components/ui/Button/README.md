# Button Component

Versatile button component with multiple variants, sizes, and support for both links and actions.

---

## 📊 Data Structure

```typescript
interface ButtonProps {
  children: React.ReactNode;  // Button text or content
  variant?: 'primary' | 'secondary' | 'outline';  // Style variant
  size?: 'base' | 'large';    // Button size
  href?: string;              // Link destination (renders as Next Link)
  onClick?: () => void;       // Click handler (renders as button)
  type?: 'button' | 'submit' | 'reset';  // Button type
  disabled?: boolean;         // Disabled state
  icon?: React.ReactNode;     // Optional icon
}
```

---

## ✅ Required Fields

- `children` - Button text or content

---

## 📋 Optional Fields

- `variant` - Visual style
  - Options: `'primary'` | `'secondary'` | `'outline'`
  - Default: `'primary'`

- `size` - Button size
  - Options: `'base'` | `'large'`
  - Default: `'base'`

- `href` - Link URL (renders as Next.js Link)
  - Default: None (renders as button)

- `onClick` - Click event handler
  - Default: None

- `type` - HTML button type
  - Options: `'button'` | `'submit'` | `'reset'`
  - Default: `'button'`

- `disabled` - Disable button
  - Default: `false`

- `icon` - Icon to display after text
  - Default: None

---

## 💻 Usage

### As Link

```tsx
import Button from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';

<Button href="/contact" variant="primary" size="large">
  Get Started
</Button>

// With icon
<Button href="/about" variant="outline" icon={<ArrowRight />}>
  Learn More
</Button>
```

### As Button (with onClick)

```tsx
<Button 
  onClick={() => alert('Clicked!')} 
  variant="secondary"
>
  Submit
</Button>
```

### As Form Submit

```tsx
<Button type="submit" variant="primary" size="large">
  Send Message
</Button>
```

### Disabled State

```tsx
<Button disabled variant="primary">
  Processing...
</Button>
```

---

## 🎨 Variants

### Primary (default)
- Solid background with brand primary color
- White text
- Best for main CTAs

### Secondary
- Solid background with secondary/accent color
- Use for alternative actions

### Outline
- Transparent background with border
- Colored text and border
- Best for tertiary actions

---

## 📏 Sizes

### Base (default)
- Standard button size
- Padding: 0.75rem 1.5rem
- Good for most use cases

### Large
- Larger button size
- Padding: 1rem 2rem
- Best for hero sections and prominent CTAs

---

## 🎯 Use Cases

### Primary Buttons
```tsx
<Button href="/contact" variant="primary">Get Quote</Button>
<Button type="submit" variant="primary">Submit</Button>
```

### Secondary Buttons
```tsx
<Button href="/services" variant="secondary">Our Services</Button>
```

### Outline Buttons
```tsx
<Button href="/about" variant="outline">Learn More</Button>
<Button onClick={handleCancel} variant="outline">Cancel</Button>
```

---

## 🔧 Customization

The Button component can be styled through:
- CSS Module: `Button.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

CSS classes:
- `.button` - Base styles
- `.button--primary` - Primary variant
- `.button--secondary` - Secondary variant
- `.button--outline` - Outline variant
- `.button--large` - Large size
- `.button__icon` - Icon wrapper

---

## 💡 Best Practices

1. **Use primary sparingly** - One primary CTA per section
2. **Hierarchy** - Primary > Secondary > Outline
3. **Consistent sizing** - Match size to context
4. **Clear labels** - Action-oriented text (e.g., "Get Quote", not "Click Here")
5. **Icons** - Use sparingly, typically for directional cues

---

## ♿ Accessibility

- Semantic HTML (uses `<a>` for links, `<button>` for actions)
- Keyboard navigable
- Focus indicators
- Disabled state properly handled
- ARIA attributes when needed

---

## 🎨 Common Patterns

### Hero CTA Pair
```tsx
<Button href="/contact" variant="primary" size="large">
  Get Started
</Button>
<Button href="/projects" variant="outline" size="large">
  View Projects
</Button>
```

### Form Actions
```tsx
<Button type="submit" variant="primary">
  Send Message
</Button>
<Button onClick={handleReset} variant="outline">
  Reset
</Button>
```

### Navigation
```tsx
<Button href="/services" variant="secondary" icon={<ArrowRight />}>
  Learn More
</Button>
```

---

## 📝 Notes

- Automatically uses Next.js Link for `href` prop
- Uses native button for `onClick` or `type` props
- Icon appears after text
- Disabled buttons prevent all interactions
- Inherits text color and hover states from theme
