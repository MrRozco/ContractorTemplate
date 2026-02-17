# 🎨 Styles Documentation

## Want to Customize Your Website's Look?

**👉 Go to the `identity/` folder!**

All website customization (colors, fonts, buttons, spacing, etc.) is now managed through an easy-to-use Identity System.

### Quick Links

📂 **[Go to Identity Folder](./identity/)**

📄 **[Quick Start Guide](./identity/QUICK-START.md)** - Change your site in 5 minutes!

📖 **[Complete Documentation](./identity/INDEX.md)** - Everything you need to know

---

## 🎯 What Can You Customize?

The Identity System lets you easily change:

- ✅ **Colors** - Primary, secondary, accent colors
- ✅ **Typography** - Fonts and text sizes
- ✅ **Buttons** - Colors, sizes, shapes
- ✅ **Spacing** - Layout and section spacing
- ✅ **Visual Effects** - Shadows, animations, roundness

**All from ONE easy-to-edit file!**

---

## 🚀 How to Get Started

1. Open: **`identity/_theme-config.scss`**
2. Read the comments (they explain everything)
3. Change values to customize your site
4. Save and refresh your browser
5. See your changes instantly!

---

## 📚 Available Documentation

Inside the `identity/` folder you'll find:

- **QUICK-START.md** - 5-minute guide for beginners
- **README.md** - Detailed user guide
- **EXAMPLES.md** - Real-world theme examples
- **TROUBLESHOOTING.md** - Problem solving guide
- **INDEX.md** - Master documentation index

---

## ⚠️ For Developers

### File Structure

```
styles/
├── identity/              ← USER-FRIENDLY CUSTOMIZATION
│   ├── _theme-config.scss    ← Edit this to customize
│   ├── _variables-bridge.scss ← Auto-generated bridge
│   └── [documentation files]
│
├── abstracts/
│   ├── _variables.scss    ← Now forwards to identity system
│   └── _mixins.scss       ← Uses identity variables
│
├── base/
├── components/
├── layout/
└── pages/
```

### How It Works

1. **User edits:** `identity/_theme-config.scss` (simple, commented)
2. **Bridge translates:** `identity/_variables-bridge.scss` (automatic)
3. **System imports:** `abstracts/_variables.scss` forwards bridge
4. **Site updates:** All components use these variables

### Integration

The identity system is fully integrated:
- All existing variables now pull from identity config
- Button mixins use identity button variables
- No breaking changes to existing components
- Easy to extend with new variables

---

## 🎨 Quick Customization Example

```scss
// In identity/_theme-config.scss
$brand-primary-color: #3b82f6;     // Change from orange to blue
$brand-button-roundness: 9999px;   // Make buttons pill-shaped
$brand-font-heading: 'Poppins', sans-serif;  // Change heading font
```

**That's it!** These changes apply site-wide automatically.

---

**Need help?** Check out the documentation in the `identity/` folder!
