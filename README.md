# BuildCo - Construction Company Website Template

A modern, responsive Next.js website template for construction companies, built with TypeScript and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional design inspired by construction industry standards
- **Fully Responsive**: Mobile-first approach ensuring great experience on all devices
- **Next.js 16**: Built with the latest Next.js App Router for optimal performance
- **TypeScript**: Type-safe development for better code quality
- **Tailwind CSS v4**: Utility-first CSS framework with custom theme
- **Lucide Icons**: Beautiful, customizable icon library

## Pages

1. **Homepage** - Hero section, stats, services overview, featured projects, and call-to-action
2. **About** - Company story, mission/vision/values, team members, and why choose us
3. **Projects** - Filterable portfolio with categories (Commercial, Residential, Industrial)
4. **Contact** - Contact form, business information, map, and FAQ section

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx      # Navigation component
│   │   └── Footer.tsx      # Footer component
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── projects/
│   │   └── page.tsx        # Projects page
│   ├── contact/
│   │   └── page.tsx        # Contact page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── package.json
```

## Customization

### Colors

The color scheme is defined in `app/globals.css`:
- Primary: Orange (#f59e0b)
- Secondary: Dark Blue (#1e3a8a)
- Accent: Sky Blue (#0ea5e9)

To customize, update the CSS variables in the `:root` selector.

### Content

- Update company information in components (Navbar, Footer)
- Modify project data in `app/projects/page.tsx`
- Update contact information in `app/contact/page.tsx`
- Change hero images and content in each page

### Images

Replace the Unsplash placeholder images with your own:
1. Add images to the `public` folder
2. Update image URLs in the components

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons

## License

This is a template project. Feel free to use and modify for your own projects.

## Support

For issues or questions, please open an issue in the repository.

