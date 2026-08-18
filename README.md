# Pranil Basnet — Developer Portfolio

A production-quality personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout with SEO metadata
│   ├── page.tsx        # Main page assembling all sections
│   ├── globals.css     # Global styles and theme variables
│   ├── sitemap.ts      # SEO sitemap
│   └── robots.ts       # SEO robots.txt
│
├── components/
│   ├── Navbar          # Sticky responsive navigation
│   ├── Hero            # Hero section with animated code window
│   ├── ValueProps      # Quick value cards
│   ├── About           # Developer story
│   ├── Skills          # Technology categories
│   ├── FeaturedProject # Flagship project showcase
│   ├── ProjectCard     # Individual project cards
│   ├── Projects        # Projects grid with modal state
│   ├── ProjectModal    # Detailed project view
│   ├── Engineering     # How I Build section
│   ├── Experience      # Timeline
│   ├── GitHubSection   # Live GitHub repos
│   ├── Contact         # Contact form
│   ├── Footer          # Site footer
│   └── ThemeProvider   # Dark/light theme context
│
├── data/
│   ├── projects.ts     # Project data (from real GitHub repos)
│   ├── skills.ts       # Technology skills
│   ├── experience.ts   # Timeline data
│   └── site.ts         # Site config (name, links, etc.)
│
└── lib/
    └── github.ts       # GitHub API service with caching
```

## Customization

### Personal Information

Edit `src/data/site.ts` to update:

- Email address (currently a placeholder)
- LinkedIn URL (currently a placeholder)
- Any other personal details

### Projects

Edit `src/data/projects.ts` to add, remove, or update projects. All project data is based on real GitHub repositories.

### Resume

The **Download Resume** buttons link to `/public/resume.pdf`. Place your actual resume PDF at `public/resume.pdf` to enable downloads. The button structure is in place but no fake PDF is included.

### GitHub Data

The GitHub section fetches real repository data from the GitHub API with 1-hour client-side caching. If the API is unavailable, it gracefully shows a fallback link.

## Features

- Dark/light theme toggle with system preference detection
- Responsive design (mobile, tablet, desktop)
- Accessible (semantic HTML, keyboard navigation, focus states, reduced-motion support)
- SEO optimized (metadata, Open Graph, Twitter cards, sitemap, robots.txt)
- Performance optimized (static generation, font optimization, minimal dependencies)
- Real GitHub data integration with graceful error handling
- Project detail modals with architecture, challenges, and learnings# Portfolio7
