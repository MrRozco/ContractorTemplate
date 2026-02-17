# MapSection Component

Embedded Google Maps iframe section for displaying business location.

---

## 📊 Data Structure

```typescript
interface MapSectionProps {
  mapUrl: string;             // Google Maps embed URL
}
```

---

## ✅ Required Fields

- `mapUrl` - Google Maps embed URL

---

## 📋 Optional Fields

None - mapUrl is the only field.

---

## 💻 Usage

### With CMS Data

```tsx
import MapSection from '@/components/sections/MapSection';
import ComponentRenderer from '@/components/utils/ComponentRenderer';

const mapData = {
  mapUrl: 'https://www.google.com/maps/embed?pb=...'
};

<ComponentRenderer componentName="MapSection" data={mapData}>
  <MapSection mapUrl={mapData.mapUrl} />
</ComponentRenderer>
```

### Without Data (Uses Defaults)

```tsx
import { defaultMapSectionData } from '@/components/sections/MapSection/defaults';

<MapSection mapUrl={defaultMapSectionData.mapUrl} />
```

### Direct Usage

```tsx
<MapSection mapUrl="https://www.google.com/maps/embed?pb=..." />
```

---

## 🎨 CMS Mapping Example

### JSON Structure

```json
{
  "mapUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9476519598093!2d-73.99185368459395!3d40.74844097932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
}
```

---

## 🗺️ How to Get Google Maps Embed URL

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your business location
3. Click **Share** button
4. Select **Embed a map** tab
5. Copy the iframe src URL
6. Use that URL in the `mapUrl` field

Example URL structure:
```
https://www.google.com/maps/embed?pb=!1m18!1m12!1m3...
```

---

## 🎯 Key Features

- **Full-Width Display** - Map spans full container width
- **Responsive** - Adapts to screen size
- **Interactive** - Users can zoom and pan
- **Lazy Loading** - Loads only when visible
- **Privacy Aware** - No referrer when downgrade

---

## 🔧 Customization

The MapSection component can be styled through:
- CSS Module: `MapSection.module.scss`

Default settings:
- Width: 100%
- Height: 450px (can be adjusted in CSS)
- Allows fullscreen
- Lazy loading enabled

---

## 💡 Usage Tips

1. **Get accurate coordinates** - Make sure the map shows your exact location
2. **Test the embed** - Preview the map before deploying
3. **Update address** - Keep map in sync with contact info
4. **Consider zoom level** - Adjust in Google Maps before copying URL
5. **Add custom markers** - Use Google Maps platform for advanced features

---

## 🎨 Common Placement

Typically used in:
- Contact page (below contact form)
- Footer sections
- About page (office location)
- Service areas page

---

## 🔒 Privacy & Performance

- Uses `referrerPolicy="no-referrer-when-downgrade"`
- Lazy loading for better performance
- Google Maps privacy policy applies
- Consider GDPR compliance if needed

---

## ♿ Accessibility

- Iframe has proper attributes
- Allows fullscreen for better viewing
- Title attribute can be added if needed

---

## 🌐 Alternative Map Services

While this component uses Google Maps, you could adapt it for:
- OpenStreetMap
- Mapbox
- Bing Maps
- Custom map solutions

Simply replace the `mapUrl` with the appropriate embed URL.
