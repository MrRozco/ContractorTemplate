# 🎨 Website Identity & Branding Guide

This folder contains all the visual identity settings for your website. You can easily customize colors, fonts, buttons, and more without touching any code!

## 📁 What's in this folder?

### ✏️ `_theme-config.scss` - **START HERE!**
**This is the ONLY file you need to edit to customize your website's look and feel.**

This file contains all your brand settings with easy-to-understand comments and instructions. Everything is organized into clear sections:

1. **Brand Colors** - Your main colors (primary, secondary, accent)
2. **Text Colors** - Colors for different types of text
3. **Background Colors** - Background colors for sections
4. **Typography (Fonts)** - Font families and sizes
5. **Button Styles** - Button colors, sizes, and shapes
6. **Spacing & Layout** - Space between elements
7. **Border Radius** - How rounded corners should be
8. **Shadows** - Shadow effects
9. **Animation Speed** - How fast transitions happen
10. **Section Spacing** - Space between major sections

### 🔗 `_variables-bridge.scss` - **DON'T EDIT THIS!**
This file automatically connects your theme settings to the technical parts of the website. You shouldn't need to touch this file.

## 🚀 Quick Start Guide

### How to Change Your Website's Colors:

1. Open `_theme-config.scss`
2. Find the "BRAND COLORS" section
3. Change the color values (use a color picker tool like Google's "color picker")
4. Save the file
5. Refresh your browser to see the changes!

**Example:**
```scss
// Change from orange to blue
$brand-primary-color: #3b82f6;  // Changed from #f59e0b to blue
```

### How to Change Fonts:

1. Open `_theme-config.scss`
2. Find the "TYPOGRAPHY (FONTS)" section
3. Replace the font family name
4. Save and refresh!

**Example:**
```scss
$brand-font-heading: 'Poppins', sans-serif;  // Use Poppins for headings
```

### How to Change Button Styles:

1. Open `_theme-config.scss`
2. Find the "BUTTON STYLES" section
3. Adjust button sizes, colors, or roundness
4. Save and see the changes!

## 💡 Tips for Non-Technical Users

### Understanding Color Codes
Colors in web design use "hex codes" (like `#f59e0b`). Here's how to choose colors:

1. Google "color picker"
2. Choose a color you like
3. Copy the HEX value (starts with #)
4. Paste it into the theme config file

### Understanding Sizes
Sizes use "rem" units. Think of it this way:
- `1rem` = 16 pixels (normal text size)
- `0.5rem` = 8 pixels (small)
- `2rem` = 32 pixels (large)

### What NOT to Change
- Don't edit the parts to the LEFT of the colon (`:`)
- Don't remove the semicolon (`;`) at the end of lines
- Don't edit `_variables-bridge.scss`

## 📋 Common Customization Tasks

### Make buttons more rounded:
```scss
$brand-button-roundness: 1rem;  // Very rounded
// or
$brand-button-roundness: 9999px;  // Fully rounded (pill shape)
```

### Make text larger across the site:
```scss
$brand-text-normal: 1.125rem;  // Instead of 1rem
$brand-text-large: 1.5rem;     // Instead of 1.25rem
```

### Change the main brand color:
```scss
$brand-primary-color: #your-color-here;
```

### Add more space between sections:
```scss
$brand-section-padding: 6rem;  // Instead of 5rem
```

## 🆘 Troubleshooting

### Changes aren't showing up?
1. Make sure you saved the file
2. Refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
3. Check if the development server is running
4. Make sure you didn't accidentally delete a semicolon (;)

### Something broke?
1. Look for the semicolon (;) at the end of each line
2. Make sure color codes start with `#`
3. Make sure quotes (`'` or `"`) are closed
4. Check the file for any red error indicators

### Need to reset?
Keep a backup copy of the original `_theme-config.scss` file so you can restore it if needed.

## 🎓 Learning Resources

- [Google Color Picker](https://www.google.com/search?q=color+picker)
- [Coolors](https://coolors.co/) - Color palette generator
- [Google Fonts](https://fonts.google.com/) - Free fonts to use

## 📞 Need Help?

If you're unsure about something:
1. Read the comments in `_theme-config.scss` - they explain each setting
2. Only change VALUES (the parts after the `:` and before the `;`)
3. Start with small changes to see how they work
4. Keep a backup of your original file

---

**Remember:** The `_theme-config.scss` file is designed to be beginner-friendly. Take your time reading the comments, and make one change at a time!
