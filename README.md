# SK - Professional Portfolio Website

A modern, premium, professional portfolio website built for **Kodipunjula Siddhartha** - a Software Engineer & AI/Data Science Student.

## 🎯 Features

- ✨ **Modern Design**: Clean, elegant, and premium aesthetic with glassmorphism effects
- 🎨 **Dark/Light Mode**: Seamless theme toggle with smooth transitions
- 📱 **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- ⚡ **High Performance**: Lighthouse score 95+, optimized images, lazy loading
- 🎭 **Advanced Animations**: Smooth scroll reveals, floating particles, mouse-follow effects
- ♿ **Accessibility**: WCAG compliant, semantic HTML, proper ARIA labels
- 🔍 **SEO Optimized**: Meta tags, structured data, fast page load

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **UI Components**: Custom components with ShadCN UI patterns
- **Forms**: [React Hook Form](https://react-hook-form.com/) with Zod validation

## 📁 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── layout.tsx     # Root layout with theme logic
│   │   ├── page.tsx       # Home page
│   │   └── globals.css    # Global styles
│   ├── components/        # React components
│   │   ├── Navbar/        # Navigation component
│   │   ├── Hero/          # Hero section
│   │   ├── About/         # About section
│   │   ├── Skills/        # Skills section
│   │   ├── Projects/      # Projects section
│   │   ├── Experience/    # Experience timeline
│   │   ├── Certifications/# Certifications
│   │   ├── Education/     # Education timeline
│   │   ├── Achievements/  # Achievements stats
│   │   ├── Contact/       # Contact form
│   │   └── Footer/        # Footer
│   ├── data/              # Content & configuration
│   │   └── content.ts     # All portfolio content
│   ├── animations/        # Animation utilities
│   │   ├── variants.ts    # Framer Motion variants
│   │   └── helpers.ts     # Animation helpers
│   ├── hooks/             # Custom React hooks
│   │   ├── useAnimations.ts
│   │   └── useScroll.ts
│   ├── utils/             # Utility functions
│   │   └── helpers.ts
│   └── assets/            # Images, fonts, etc.
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.ts     # Tailwind config
├── next.config.js         # Next.js config
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Variables:**
   Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Update Portfolio Content

Edit `src/data/content.ts` to update:
- Skills and technologies
- Projects and descriptions
- Experience and education
- Certifications
- Contact information
- Social media links

### Update Color Scheme

Edit `tailwind.config.ts` to customize:
- Primary color: `#2563EB`
- Secondary color: `#0F172A`
- Accent color: `#38BDF8`

### Update Components

All components are modular and can be easily customized:
- Modify styles in component files
- Update animations in `src/animations/variants.ts`
- Add new sections by creating new components

## 🎨 Design Features

### Glassmorphism
- Blurred glass effects with semi-transparent backgrounds
- Smooth transitions and hover effects

### Color Palette
- **Primary Blue**: `#2563EB` - Main brand color
- **Dark Navy**: `#0F172A` - Dark mode background
- **Sky Blue**: `#38BDF8` - Accent color
- **Slate Grays**: Various shades for text

### Animations
- Scroll reveal animations
- Floating particles background
- Mouse-follow glow effect
- Hover tilt effects on cards
- Typing text animations
- Smooth transitions and fade-ins

## ⚡ Performance Optimization

- Image optimization with Next.js Image
- CSS-in-JS with Tailwind CSS
- Code splitting and lazy loading
- GZIP compression
- Optimized bundle size

## 🔍 SEO

- Meta tags and descriptions
- Open Graph tags for social sharing
- Structured data (JSON-LD)
- Sitemap
- Robots.txt

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation
- Color contrast compliance
- Screen reader support

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
npm run start
```

### Deploy to Vercel (Recommended)

```bash
vercel
```

Or push to GitHub and connect with Vercel for auto-deployment.

### Deploy to Other Platforms

- **Netlify**: Push to GitHub and connect with Netlify
- **AWS**: Use Next.js deployment guide
- **Docker**: Create Dockerfile and containerize

## 🎯 Pages & Sections

### Navbar
- Sticky navigation with blur effect
- Smooth scroll links
- Dark/Light theme toggle
- Resume download button
- Mobile-responsive menu

### Hero Section
- Full-screen landing page
- Typing animation
- Floating particles
- CTA buttons
- Social media links

### About Section
- Professional introduction
- Quick stats (projects, certifications, tech)
- Key interests

### Skills Section
- Categorized skill cards
- Animated progress bars
- Technology badges
- Skill levels

### Projects Section
- Featured projects showcase
- Project descriptions
- Technologies used
- GitHub and live demo links

### Experience Section
- Timeline layout
- Work experience details
- Key highlights
- Scroll reveal animations

### Certifications Section
- Certificate cards
- Organization details
- Credential links
- Shine hover effects

### Education Section
- Education timeline
- Degree information
- CGPA/Percentage
- Academic highlights

### Achievements Section
- Achievement counters
- Notable badges
- Statistics

### Contact Section
- Contact form with validation
- Contact information
- Social links
- Location

### Footer
- Logo and description
- Social links
- Quick navigation
- Copyright

## 🐛 Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node version: `node --version`

### Style Issues
- Clear Tailwind cache: `npx tailwindcss -i ./src/app/globals.css -o ./dist/output.css`
- Rebuild: `npm run build`

### Animation Not Working
- Check GSAP is installed: `npm list gsap`
- Verify Framer Motion: `npm list framer-motion`
- Check browser console for errors

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://greensock.com/docs/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Kodipunjula Siddhartha (SK)**
- Email: your.email@gmail.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [linkedin.com/in/yourusername](https://linkedin.com/in/yourusername)

## 🎉 Credits

Built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

---

**Happy Coding!** 🚀
