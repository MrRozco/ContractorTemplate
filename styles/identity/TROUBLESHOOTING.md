# 🆘 Troubleshooting Guide

Having issues with your theme customization? This guide will help you fix common problems.

---

## 🔴 Common Problems & Solutions

### Problem 1: Changes Not Showing Up

**Symptoms:**
- I changed colors but nothing happened
- The website still looks the same

**Solutions:**
1. **Save the file** - Make sure you saved `_theme-config.scss` (Ctrl+S or Cmd+S)
2. **Hard refresh browser** - Press Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. **Clear cache** - In browser settings, clear cached images and files
4. **Restart dev server** - Stop and restart your development server
5. **Check file name** - Make sure you edited `_theme-config.scss` not a different file

**Still not working?**
- Make sure you're editing the file in: `frontend/styles/identity/_theme-config.scss`
- Check if your development server is running
- Look at the browser console for errors (F12)

---

### Problem 2: Website Looks Broken / Strange

**Symptoms:**
- Colors disappeared
- Layout looks weird
- Text is invisible

**Most Common Cause: Missing semicolon (;)**

**How to fix:**
1. Look through your changes in `_theme-config.scss`
2. Make sure every line ends with a semicolon (`;`)
3. Example:
   ```scss
   // ❌ WRONG - Missing semicolon
   $brand-primary-color: #3b82f6
   
   // ✅ CORRECT - Has semicolon
   $brand-primary-color: #3b82f6;
   ```

**Other checks:**
- Make sure color codes start with `#`
- Make sure font names are in quotes: `'Roboto'` not `Roboto`
- Make sure you didn't delete any variable names (the part before the `:`)

---

### Problem 3: Color Not Working / Wrong Color

**Symptoms:**
- Color appears black or wrong
- No color showing at all

**Solutions:**

**Check color format:**
```scss
// ✅ CORRECT
$brand-primary-color: #3b82f6;        // Has # and 6 characters

// ❌ WRONG - Missing #
$brand-primary-color: 3b82f6;

// ❌ WRONG - Too short
$brand-primary-color: #3b8;

// ❌ WRONG - Has quotes (don't use quotes for colors)
$brand-primary-color: "#3b82f6";
```

**Get colors from color picker:**
1. Google "color picker"
2. Choose your color
3. Copy the HEX value (includes the #)
4. Paste directly into the file

---

### Problem 4: Buttons Look Wrong

**Symptoms:**
- Buttons are huge or tiny
- Buttons have weird shapes
- Button colors are wrong

**Solutions:**

**For button size issues:**
```scss
// Check these values are in rem units:
$brand-button-medium-padding-vertical: 0.75rem;     // Has 'rem'
$brand-button-medium-padding-horizontal: 1.5rem;    // Has 'rem'

// ❌ WRONG - Missing 'rem'
$brand-button-medium-padding-vertical: 0.75;
```

**For button shape issues:**
```scss
// Values for roundness:
$brand-button-roundness: 0;           // Square (no rounding)
$brand-button-roundness: 0.5rem;      // Slightly rounded
$brand-button-roundness: 1rem;        // More rounded
$brand-button-roundness: 9999px;      // Pill shape (fully rounded)

// ❌ WRONG - Negative values
$brand-button-roundness: -0.5rem;
```

---

### Problem 5: Fonts Not Changing

**Symptoms:**
- Changed font family but it looks the same

**Solutions:**

**Make sure font name has quotes:**
```scss
// ✅ CORRECT
$brand-font-heading: 'Poppins', sans-serif;

// ❌ WRONG - Missing quotes
$brand-font-heading: Poppins, sans-serif;
```

**For custom fonts (Google Fonts, etc.):**
1. You need to import the font first (usually in a layout or head file)
2. Then reference it in the theme config
3. Font must be loaded before it will show

**Safe system fonts (always work):**
```scss
// These don't need importing:
$brand-font-heading: 'Arial', sans-serif;
$brand-font-heading: 'Georgia', serif;
$brand-font-heading: 'Times New Roman', serif;
$brand-font-heading: 'Courier New', monospace;
```

---

### Problem 6: Spacing Issues

**Symptoms:**
- Too much or too little space between sections
- Elements overlapping
- Page looks cramped or too spread out

**Solutions:**

**Check spacing values have units:**
```scss
// ✅ CORRECT - Has 'rem'
$brand-section-padding: 5rem;
$brand-space-large: 2rem;

// ❌ WRONG - Missing 'rem'
$brand-section-padding: 5;
$brand-space-large: 2;
```

**Recommended values:**
- **Small spacing:** 3rem - 4rem
- **Medium spacing (default):** 5rem
- **Large spacing:** 6rem - 8rem

---

### Problem 7: Syntax Errors

**Symptoms:**
- Editor showing red errors
- Website completely broken
- Error messages in browser console

**Common syntax mistakes:**

```scss
// ❌ WRONG - Missing semicolon
$brand-primary-color: #3b82f6

// ✅ CORRECT
$brand-primary-color: #3b82f6;

// ❌ WRONG - Extra semicolon
$brand-primary-color: #3b82f6;;

// ✅ CORRECT
$brand-primary-color: #3b82f6;

// ❌ WRONG - Missing colon
$brand-primary-color #3b82f6;

// ✅ CORRECT
$brand-primary-color: #3b82f6;
```

---

### Problem 8: Don't Know What Changed

**Symptoms:**
- Made lots of changes, now confused
- Want to start over
- Need to undo changes

**Solutions:**

**Restore from backup:**
1. If you kept a backup, replace the file with the original
2. Start fresh with small changes

**Use version control (if available):**
1. Check if your project uses Git
2. Use `git diff` to see changes
3. Use `git checkout` to restore original

**Manual restore:**
If you have no backup, here are the original values:

```scss
// Original color scheme:
$brand-primary-color: #f59e0b;          // Orange
$brand-secondary-color: #1e3a8a;        // Dark blue
$brand-accent-color: #0ea5e9;           // Sky blue

// Original button settings:
$brand-button-roundness: 0.5rem;

// Original spacing:
$brand-section-padding: 5rem;
```

---

## 🔍 How to Find Errors

### Method 1: Visual Editor Clues
- **Red wavy lines** = Syntax error on that line
- **Red marks in scrollbar** = Errors exist in file
- Hover over red marks to see error message

### Method 2: Browser Console
1. Open your website in browser
2. Press **F12** to open developer tools
3. Click **Console** tab
4. Look for red error messages
5. Errors often point to the problem

### Method 3: Process of Elimination
1. **Comment out recent changes:**
   ```scss
   // $brand-primary-color: #3b82f6;
   ```
2. Save and refresh
3. If it works, the commented line had an error
4. Fix the line and uncomment

---

## ✅ Prevention Checklist

Before saving changes, verify:

- [ ] Every line ends with a semicolon (`;`)
- [ ] Color codes start with `#`
- [ ] Font names are in quotes (`'Poppins'`)
- [ ] Size values include units (`0.5rem`, `5rem`, `9999px`)
- [ ] No extra or missing colons (`:`)
- [ ] No deleted variable names
- [ ] File is saved
- [ ] You edited the correct file (`_theme-config.scss`)

---

## 🆘 Emergency: Complete Reset

**If everything is broken and you need to start over:**

### Option 1: Restore Original File
Download or copy the original `_theme-config.scss` from your project repository

### Option 2: Delete and Recreate
1. Delete `_theme-config.scss`
2. The system will regenerate it with defaults

### Option 3: Manual Fix
Replace the entire contents with this minimal working version:

```scss
// Minimal working configuration
$brand-primary-color: #f59e0b;
$brand-primary-light: #fbbf24;
$brand-primary-dark: #d97706;

$brand-secondary-color: #1e3a8a;
$brand-secondary-light: #3b82f6;
$brand-secondary-dark: #1e40af;

$brand-accent-color: #0ea5e9;
$brand-accent-light: #38bdf8;
$brand-accent-dark: #0284c7;

$brand-text-primary: #1a1a1a;
$brand-text-secondary: #6b7280;
$brand-text-muted: #9ca3af;
$brand-text-white: #ffffff;

$brand-bg-primary: #ffffff;
$brand-bg-secondary: #f9fafb;
$brand-bg-dark: #111827;

$brand-font-body: -apple-system, sans-serif;
$brand-font-heading: -apple-system, sans-serif;

$brand-text-normal: 1rem;
$brand-text-huge: 2.25rem;

$brand-button-roundness: 0.5rem;
$brand-section-padding: 5rem;
```

Then gradually add back customizations one at a time.

---

## 📞 Still Need Help?

If you're still stuck:

1. **Check the README.md** - Contains detailed explanations
2. **Check EXAMPLES.md** - See working theme examples
3. **Ask for help** - Provide:
   - What you changed
   - What you expected to happen
   - What actually happened
   - Any error messages you see

---

**Remember:** It's hard to permanently break anything! The worst that can happen is you need to restore from a backup or reset the file. Don't be afraid to experiment! 🎨
