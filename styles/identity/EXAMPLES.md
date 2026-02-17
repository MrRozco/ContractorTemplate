# 🎨 Visual Customization Examples

This guide shows you exactly what happens when you change different settings. Use these examples to understand the impact of each customization.

---

## 🌈 Color Examples

### Example 1: Tech Startup Look
**Goal:** Modern, professional, trustworthy

```scss
// In _theme-config.scss, update these lines:
$brand-primary-color: #3b82f6;          // Bright blue
$brand-primary-light: #60a5fa;          // Light blue
$brand-primary-dark: #2563eb;           // Dark blue

$brand-secondary-color: #1e293b;        // Slate dark
$brand-secondary-light: #334155;        // Slate medium
$brand-secondary-dark: #0f172a;         // Almost black

$brand-accent-color: #06b6d4;           // Cyan accent
```

**What changes:**
- All buttons become blue instead of orange
- Hero sections use dark slate background
- Links and highlights are blue
- Call-to-action sections have cyan accents

---

### Example 2: Nature/Landscaping Business
**Goal:** Natural, fresh, eco-friendly

```scss
$brand-primary-color: #16a34a;          // Forest green
$brand-primary-light: #22c55e;          // Bright green
$brand-primary-dark: #15803d;           // Dark green

$brand-secondary-color: #78350f;        // Earth brown
$brand-secondary-light: #92400e;        // Medium brown
$brand-secondary-dark: #451a03;         // Deep brown

$brand-accent-color: #0ea5e9;           // Sky blue
```

**What changes:**
- Primary buttons and highlights become green (natural feel)
- Section backgrounds use earth tones
- Accent elements use sky blue (outdoor feeling)

---

### Example 3: Luxury/Premium Brand
**Goal:** Elegant, sophisticated, high-end

```scss
$brand-primary-color: #fbbf24;          // Gold
$brand-primary-light: #fcd34d;          // Light gold
$brand-primary-dark: #f59e0b;           // Dark gold

$brand-secondary-color: #1e1e1e;        // Charcoal
$brand-secondary-light: #2d2d2d;        // Dark gray
$brand-secondary-dark: #0a0a0a;         // Almost black

$brand-accent-color: #8b5cf6;           // Royal purple
```

**What changes:**
- Gold buttons and accents (premium feel)
- Dark, sleek backgrounds
- Purple highlights for special elements

---

## 🔘 Button Style Examples

### Example 1: Rounded Pill Buttons
**Goal:** Friendly, modern, approachable

```scss
$brand-button-roundness: 9999px;        // Fully rounded (pill shape)
$brand-button-medium-padding-vertical: 0.875rem;    // 14px
$brand-button-medium-padding-horizontal: 2rem;      // 32px
```

**Result:** Buttons look like pills - very friendly and modern

---

### Example 2: Sharp, Angular Buttons
**Goal:** Professional, serious, corporate

```scss
$brand-button-roundness: 0;             // No roundness (sharp corners)
$brand-button-medium-padding-vertical: 0.75rem;
$brand-button-medium-padding-horizontal: 1.5rem;
```

**Result:** Buttons have sharp corners - very corporate and professional

---

### Example 3: Large, Bold Buttons
**Goal:** Action-oriented, eye-catching

```scss
$brand-button-large-padding-vertical: 1.25rem;      // 20px
$brand-button-large-padding-horizontal: 2.5rem;     // 40px
$brand-button-large-font-size: 1.25rem;             // 20px text
$brand-button-roundness: 0.75rem;                   // Nicely rounded
```

**Result:** Big, chunky buttons that demand attention

---

## ✍️ Typography Examples

### Example 1: Modern Sans-Serif
**Goal:** Clean, modern, easy to read

```scss
$brand-font-body: 'Inter', -apple-system, sans-serif;
$brand-font-heading: 'Inter', -apple-system, sans-serif;

$brand-text-normal: 1rem;               // 16px
$brand-text-huge: 2.5rem;               // 40px headings
```

**Note:** You'll need to import Inter from Google Fonts first

**Result:** Clean, modern look across all text

---

### Example 2: Editorial/Magazine Style
**Goal:** Sophisticated, readable, editorial

```scss
$brand-font-body: 'Georgia', serif;
$brand-font-heading: 'Playfair Display', serif;

$brand-text-normal: 1.125rem;           // 18px (larger for readability)
$brand-text-huge: 3rem;                 // 48px (dramatic headings)
```

**Result:** Magazine-like, editorial feel with serif fonts

---

### Example 3: Tech/Startup Feel
**Goal:** Modern, clean, techy

```scss
$brand-font-body: 'Roboto', sans-serif;
$brand-font-heading: 'Poppins', sans-serif;

$brand-text-normal: 1rem;
$brand-text-huge: 2.75rem;
$brand-text-weight-bold: 700;           // Very bold headings
```

**Result:** Clean tech startup aesthetic

---

## 📏 Spacing Examples

### Example 1: Compact Layout
**Goal:** Information-dense, efficient use of space

```scss
$brand-section-padding: 3rem;           // 48px between sections
$brand-space-large: 1.5rem;             // 24px for element spacing
$brand-space-medium: 1rem;              // 16px
```

**Result:** More content visible on screen, less scrolling

---

### Example 2: Airy/Spacious Layout
**Goal:** Breathing room, luxury feel, easy on eyes

```scss
$brand-section-padding: 7rem;           // 112px between sections
$brand-space-large: 3rem;               // 48px for element spacing
$brand-space-medium: 2rem;              // 32px
```

**Result:** Lots of white space, feels premium and less cluttered

---

### Example 3: Balanced Layout (Default)
**Goal:** Good balance of content and space

```scss
$brand-section-padding: 5rem;           // 80px between sections
$brand-space-large: 2rem;               // 32px
$brand-space-medium: 1.5rem;            // 24px
```

**Result:** Professional balance - current default

---

## 🎭 Complete Theme Examples

### Theme 1: "Fresh & Modern"
Perfect for: Tech companies, startups, SaaS products

```scss
// Colors
$brand-primary-color: #3b82f6;          // Blue
$brand-secondary-color: #1e293b;        // Slate
$brand-accent-color: #0ea5e9;           // Cyan

// Typography
$brand-font-body: 'Inter', sans-serif;
$brand-font-heading: 'Inter', sans-serif;
$brand-text-normal: 1rem;

// Buttons
$brand-button-roundness: 0.5rem;        // Medium rounded
$brand-button-medium-padding-vertical: 0.75rem;
$brand-button-medium-padding-horizontal: 1.5rem;

// Spacing
$brand-section-padding: 5rem;
```

---

### Theme 2: "Bold & Playful"
Perfect for: Creative agencies, design studios, entertainment

```scss
// Colors
$brand-primary-color: #ec4899;          // Hot pink
$brand-secondary-color: #8b5cf6;        // Purple
$brand-accent-color: #f59e0b;           // Orange

// Typography
$brand-font-body: 'Poppins', sans-serif;
$brand-font-heading: 'Poppins', sans-serif;
$brand-text-normal: 1rem;
$brand-text-huge: 3rem;                 // Large headings

// Buttons
$brand-button-roundness: 9999px;        // Pill shape
$brand-button-medium-padding-vertical: 1rem;
$brand-button-medium-padding-horizontal: 2rem;

// Spacing
$brand-section-padding: 6rem;           // Lots of space
```

---

### Theme 3: "Professional Corporate"
Perfect for: Law firms, consulting, finance, B2B

```scss
// Colors
$brand-primary-color: #1e40af;          // Navy blue
$brand-secondary-color: #1e293b;        // Dark slate
$brand-accent-color: #0891b2;           // Teal

// Typography
$brand-font-body: 'Roboto', sans-serif;
$brand-font-heading: 'Roboto', sans-serif;
$brand-text-normal: 1rem;
$brand-text-weight-bold: 700;

// Buttons
$brand-button-roundness: 0.25rem;       // Slightly rounded
$brand-button-medium-padding-vertical: 0.75rem;
$brand-button-medium-padding-horizontal: 1.5rem;

// Spacing
$brand-section-padding: 4rem;           // Compact, professional
```

---

### Theme 4: "Organic & Natural"
Perfect for: Environmental, landscaping, health, wellness

```scss
// Colors
$brand-primary-color: #16a34a;          // Green
$brand-secondary-color: #78350f;        // Brown
$brand-accent-color: #0ea5e9;           // Sky blue

// Typography
$brand-font-body: 'Open Sans', sans-serif;
$brand-font-heading: 'Merriweather', serif;
$brand-text-normal: 1.0625rem;          // Slightly larger (17px)

// Buttons
$brand-button-roundness: 0.75rem;       // Well rounded
$brand-button-medium-padding-vertical: 0.875rem;
$brand-button-medium-padding-horizontal: 1.75rem;

// Spacing
$brand-section-padding: 5.5rem;         // Generous spacing
```

---

### Theme 5: "Minimal & Elegant"
Perfect for: Portfolios, architects, luxury brands

```scss
// Colors
$brand-primary-color: #000000;          // Black
$brand-secondary-color: #404040;        // Gray
$brand-accent-color: #fbbf24;           // Gold accent

// Typography
$brand-font-body: 'Lato', sans-serif;
$brand-font-heading: 'Playfair Display', serif;
$brand-text-normal: 1rem;
$brand-text-huge: 3.5rem;               // Very large headings

// Buttons
$brand-button-roundness: 0;             // Sharp corners
$brand-button-medium-padding-vertical: 0.875rem;
$brand-button-medium-padding-horizontal: 2rem;

// Spacing
$brand-section-padding: 7rem;           // Very spacious
```

---

## 🎯 How to Use These Examples

1. **Choose a theme** that matches your brand
2. **Copy the code** for that theme
3. **Open** `_theme-config.scss`
4. **Replace** the corresponding lines with the new values
5. **Save** the file
6. **Refresh** your browser to see the changes

---

## 💡 Pro Tips

### Mix and Match
- Use colors from one theme with typography from another
- Combine button styles with different color schemes
- Experiment to find your perfect combination

### Test on Real Content
- Make changes and view actual pages
- Check how it looks on mobile devices
- Test with different types of content (text, images, buttons)

### Make Small Changes
- Change one thing at a time
- See how it looks before changing more
- It's easier to track what works and what doesn't

### Keep Notes
- Save themes you like in a separate text file
- Document what works for your brand
- Keep a backup of your favorite configurations

---

**Ready to customize?** Pick an example above and try it out!
