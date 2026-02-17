# BeforeAfterSlider Component

Interactive slider to compare before and after images with a draggable divider.

---

## 📊 Data Structure

```typescript
interface BeforeAfterSliderData {
  beforeImage: string;        // URL to "before" image
  afterImage: string;         // URL to "after" image
  beforeLabel?: string;       // Label for before state
  afterLabel?: string;        // Label for after state
}
```

---

## ✅ Required Fields

- `beforeImage` - URL to the "before" image
- `afterImage` - URL to the "after" image

---

## 📋 Optional Fields

- `beforeLabel` - Custom label for before state
  - Default: "Before"

- `afterLabel` - Custom label for after state
  - Default: "After"

---

## 💻 Usage

### With CMS Data

```tsx
import BeforeAfterSlider from '@/components/sections/BeforeAfterSlider';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const sliderData = {
  beforeImage: 'https://example.com/before.jpg',
  afterImage: 'https://example.com/after.jpg',
  beforeLabel: 'Before Renovation',
  afterLabel: 'After Renovation'
};

<ComponentRenderer componentName="BeforeAfterSlider" data={sliderData}>
  <BeforeAfterSlider 
    beforeImage={sliderData.beforeImage}
    afterImage={sliderData.afterImage}
    beforeLabel={sliderData.beforeLabel}
    afterLabel={sliderData.afterLabel}
  />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultBeforeAfterSliderData } from '@/components/sections/BeforeAfterSlider/defaults';

<BeforeAfterSlider 
  beforeImage={defaultBeforeAfterSliderData.beforeImage}
  afterImage={defaultBeforeAfterSliderData.afterImage}
/>
```

### Direct Props Usage

```tsx
<BeforeAfterSlider 
  beforeImage="/images/before.jpg"
  afterImage="/images/after.jpg"
  beforeLabel="Before"
  afterLabel="After"
/>
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "beforeImage": "https://cdn.example.com/projects/renovation-before.jpg",
  "afterImage": "https://cdn.example.com/projects/renovation-after.jpg",
  "beforeLabel": "Before Renovation",
  "afterLabel": "After Renovation"
}
```

---

## 🎯 Key Features

- **Interactive Slider** - Drag to compare before/after
- **Touch Support** - Works on mobile and touch devices
- **Mouse Support** - Drag or click to position
- **Smooth Animation** - Fluid slider movement
- **Responsive** - Adapts to container size
- **Custom Labels** - Configurable before/after text

---

## 🔧 Customization

The BeforeAfterSlider component can be styled through:
- CSS Module: `BeforeAfterSlider.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

Image recommendations:
- Same dimensions for both images
- Recommended: 1200x800px or larger
- Format: JPG or WebP for best performance
- Ensure images are properly aligned

---

## 📱 Browser Support

- Desktop: Chrome, Firefox, Safari, Edge
- Mobile: iOS Safari, Chrome Mobile
- Touch and mouse interactions
- Progressive enhancement for older browsers
