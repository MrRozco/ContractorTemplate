# 🎨 QUICK START GUIDE - Change Your Website's Look!

**Welcome!** This guide will help you customize your website's appearance in just a few minutes.

---

## ⚡ What You Need to Know

You only need to edit **ONE FILE**: `_theme-config.scss`

**That's it!** Everything else updates automatically.

---

## 🎯 5-Minute Customization Tasks

### 1️⃣ Change Your Main Brand Color

**File:** `_theme-config.scss`  
**Line:** Around line 21

```scss
// Find this line:
$brand-primary-color: #f59e0b;  

// Change it to your color:
$brand-primary-color: #YOUR-COLOR-HERE;
```

**How to pick a color:**
1. Google "color picker"
2. Choose your color
3. Copy the HEX code (starts with `#`)
4. Paste it in the file

---

### 2️⃣ Change Button Roundness

**File:** `_theme-config.scss`  
**Line:** Around line 135

```scss
// For slightly rounded buttons:
$brand-button-roundness: 0.25rem;

// For medium rounded buttons (current):
$brand-button-roundness: 0.5rem;

// For very rounded buttons:
$brand-button-roundness: 1rem;

// For pill-shaped buttons:
$brand-button-roundness: 9999px;
```

---

### 3️⃣ Make Text Bigger/Smaller

**File:** `_theme-config.scss`  
**Line:** Around line 75

```scss
// To make normal text bigger:
$brand-text-normal: 1.125rem;  // Instead of 1rem

// To make headings bigger:
$brand-text-huge: 2.5rem;      // Instead of 2.25rem
```

---

### 4️⃣ Change Font Family

**File:** `_theme-config.scss`  
**Line:** Around line 65

```scss
// Popular font options:
$brand-font-heading: 'Poppins', sans-serif;
$brand-font-heading: 'Montserrat', sans-serif;
$brand-font-heading: 'Roboto', sans-serif;
$brand-font-heading: 'Open Sans', sans-serif;
```

**Note:** You may need to import the font separately using Google Fonts or similar.

---

### 5️⃣ Add More Space Between Sections

**File:** `_theme-config.scss`  
**Line:** Around line 164

```scss
// Current:
$brand-section-padding: 5rem;

// For more space:
$brand-section-padding: 6rem;  // or 7rem, 8rem, etc.

// For less space:
$brand-section-padding: 4rem;  // or 3rem
```

---

## 🎨 Pre-Made Color Schemes

Copy and paste these into your `_theme-config.scss` to try different looks!

### Modern Blue & Orange (Current)
```scss
$brand-primary-color: #f59e0b;
$brand-secondary-color: #1e3a8a;
$brand-accent-color: #0ea5e9;
```

### Professional Green
```scss
$brand-primary-color: #10b981;      // Green
$brand-secondary-color: #1f2937;    // Dark gray
$brand-accent-color: #3b82f6;       // Blue
```

### Bold Purple
```scss
$brand-primary-color: #8b5cf6;      // Purple
$brand-secondary-color: #ec4899;    // Pink
$brand-accent-color: #06b6d4;       // Cyan
```

### Elegant Navy & Gold
```scss
$brand-primary-color: #fbbf24;      // Gold
$brand-secondary-color: #1e3a8a;    // Navy
$brand-accent-color: #f59e0b;       // Orange
```

### Fresh Mint
```scss
$brand-primary-color: #14b8a6;      // Teal
$brand-secondary-color: #0f766e;    // Dark teal
$brand-accent-color: #06b6d4;       // Cyan
```

---

## 📋 Checklist for a Complete Rebrand

- [ ] Change primary color
- [ ] Change secondary color  
- [ ] Change accent color
- [ ] Update button roundness
- [ ] Adjust font sizes (if needed)
- [ ] Change font families (if desired)
- [ ] Update section spacing
- [ ] Test on mobile and desktop
- [ ] Save and refresh browser

---

## ⚠️ Important Rules

### ✅ DO:
- Edit values to the RIGHT of the colon (`:`)
- Keep the semicolon (`;`) at the end of each line
- Use color codes starting with `#`
- Save the file after making changes
- Refresh your browser to see changes

### ❌ DON'T:
- Edit the variable names (left side of `:`)
- Remove semicolons (`;`)
- Edit `_variables-bridge.scss`
- Delete entire lines
- Remove quote marks around font names

---

## 🚀 How to See Your Changes

1. **Save** the `_theme-config.scss` file (Ctrl+S or Cmd+S)
2. **Refresh** your browser (F5 or Ctrl+R)
3. **Hard refresh** if needed (Ctrl+Shift+R or Cmd+Shift+R)

If you still don't see changes, restart your development server.

---

## 🆘 "Help! Something Broke!"

### Quick Fixes:

**Problem:** Colors disappeared
- **Fix:** Make sure color codes start with `#` and have 6 characters
- **Example:** `#f59e0b` ✅  |  `f59e0b` ❌

**Problem:** Site won't load
- **Fix:** Check for missing semicolons (`;`) at end of lines
- **Look for:** Red error indicators in your editor

**Problem:** Fonts look weird
- **Fix:** Make sure font names are in quotes
- **Example:** `'Poppins', sans-serif` ✅  |  `Poppins, sans-serif` ❌

**Problem:** I want to start over
- **Fix:** Keep a backup of the original file, or re-download from your repository

---

## 🎓 Learn More

For the full guide with detailed explanations, see **README.md** in this folder.

---

## 💡 Tips for Success

1. **Make one change at a time** - Easier to see what each change does
2. **Use the color picker** - Google "color picker" for easy color selection
3. **Keep a backup** - Copy the original file before making big changes
4. **Test as you go** - Save and refresh often to see your changes
5. **Start small** - Begin with just changing colors, then move to other settings

---

**Happy customizing!** 🎉

You now have full control over your website's visual identity without needing to touch any complex code!
