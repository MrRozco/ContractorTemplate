# 🎨 Website Customization - Simple Guide

**For Non-Technical Team Members**

---

## What This Is

We've created a simple system that lets you customize the website's appearance without knowing how to code. You can change colors, fonts, button styles, and spacing by editing just one file!

---

## 📍 Where to Find It

**Location:** `frontend/styles/identity/`

**The file you'll edit:** `_theme-config.scss`

---

## 🎯 What You Can Change

### Colors
- Main brand color (appears on buttons, links, highlights)
- Secondary color (used in sections and backgrounds)
- Accent color (special highlights)
- Text colors
- Background colors

### Fonts
- Choose different font families
- Make text bigger or smaller
- Make headings bolder

### Buttons
- Change button colors
- Make buttons more or less rounded
- Adjust button sizes (small, medium, large)

### Spacing
- Add more space between sections
- Adjust overall layout spacing
- Make the site feel more open or compact

---

## 🚀 How to Make Changes (3 Easy Steps)

### Step 1: Open the File
1. Open your code editor (VS Code or similar)
2. Navigate to: `frontend/styles/identity/`
3. Open the file: `_theme-config.scss`

### Step 2: Make Your Changes
1. Read the comments (gray text) - they explain each setting
2. Find what you want to change
3. Edit the value (the part after the colon `:`)
4. Keep the semicolon `;` at the end

**Example:**
```scss
// Change this:
$brand-primary-color: #f59e0b;  

// To this (for blue):
$brand-primary-color: #3b82f6;
```

### Step 3: See Your Changes
1. **Save** the file (Ctrl+S or Cmd+S)
2. **Refresh** your web browser
3. Your changes should appear!

---

## 🎨 Common Tasks

### Change Main Brand Color
1. Open `_theme-config.scss`
2. Find line ~21: `$brand-primary-color:`
3. Use Google's color picker to choose a color
4. Copy the color code (starts with #)
5. Replace the old color
6. Save and refresh!

### Make Buttons Pill-Shaped
1. Open `_theme-config.scss`
2. Find line ~135: `$brand-button-roundness:`
3. Change the value to `9999px;`
4. Save and refresh!

### Change Heading Font
1. Open `_theme-config.scss`
2. Find line ~69: `$brand-font-heading:`
3. Change to: `'Your Font Name', sans-serif;`
4. Save and refresh!
5. (Note: Custom fonts need to be imported first)

### Add More Space Between Sections
1. Open `_theme-config.scss`
2. Find line ~164: `$brand-section-padding:`
3. Change `5rem` to `6rem` or `7rem`
4. Save and refresh!

---

## 📚 Help Documents Available

We've created several guides to help you:

1. **QUICK-START.md** - Get started in 5 minutes
2. **README.md** - Detailed guide explaining everything
3. **EXAMPLES.md** - Ready-to-use color schemes and themes
4. **TROUBLESHOOTING.md** - Fix common problems

All files are in: `frontend/styles/identity/`

---

## 💡 Important Tips

### ✅ DO:
- **Read the comments** - They explain what each setting does
- **Make one change at a time** - Easier to see what works
- **Save after each change** - Then refresh browser to see it
- **Keep a backup** - Copy the original file before major changes
- **Use a color picker** - Google "color picker" for easy color selection

### ❌ DON'T:
- **Don't remove semicolons (`;`)** - Every line needs one at the end
- **Don't remove the dollar sign ($)** - Variable names start with $
- **Don't edit other files** - Only edit `_theme-config.scss`
- **Don't panic if something breaks** - You can restore from backup

---

## 🎨 Ready-Made Color Schemes

Try these popular combinations! Just copy and paste into `_theme-config.scss`:

### Modern Blue (Tech/Startup)
```scss
$brand-primary-color: #3b82f6;
$brand-secondary-color: #1e293b;
$brand-accent-color: #06b6d4;
```

### Nature Green (Landscaping/Eco)
```scss
$brand-primary-color: #16a34a;
$brand-secondary-color: #78350f;
$brand-accent-color: #0ea5e9;
```

### Elegant Navy & Gold (Luxury)
```scss
$brand-primary-color: #fbbf24;
$brand-secondary-color: #1e1e1e;
$brand-accent-color: #8b5cf6;
```

---

## 🆘 Something Went Wrong?

### Changes Not Showing?
1. Make sure you saved the file
2. Do a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
3. Check if the development server is running

### Site Looks Broken?
1. Check for missing semicolons (`;`)
2. Make sure color codes start with `#`
3. Restore from your backup copy

### Need to Reset?
1. Keep a backup of the original file
2. You can always replace the file with the backup
3. Or ask a developer to reset it

---

## 📞 Getting Help

1. **Check TROUBLESHOOTING.md** - Solutions to common problems
2. **Check EXAMPLES.md** - See working theme examples
3. **Ask a developer** - They can help with tricky issues

---

## ✨ You're Ready!

The system is designed to be beginner-friendly. Don't be afraid to experiment - you can always undo changes or restore from a backup!

### Your To-Do List:
- [ ] Locate the file: `frontend/styles/identity/_theme-config.scss`
- [ ] Read the comments inside the file
- [ ] Try changing one color
- [ ] Save and see the result
- [ ] Explore other customization options
- [ ] Reference the help documents when needed

---

**Happy customizing!** 🎉

If you can copy, paste, and use a color picker, you can customize this website!
