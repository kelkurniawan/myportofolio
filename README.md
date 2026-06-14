# Kelkurniawan Portfolio

A modern, animated portfolio website showcasing QA engineering, full-stack development, and AI integration expertise. Built with Next.js 16, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design** — Mobile-first, optimized for all screen sizes
- **Smooth Animations** — Scroll-reveal transitions powered by CSS + IntersectionObserver
- **Dark/Light Mode** — Theme toggle with `next-themes`
- **SEO Optimized** — Server components, metadata, and semantic HTML
- **Production Ready** — Type-safe (TypeScript strict), ESLint checked, zero console errors
- **Easy Deployment** — Vercel-ready, automatic deployments from git push

## 📋 Sections

- **Hero** — Animated introduction with typing effect and CTAs
- **About** — Personal profile with location, role, education, and stats
- **Skills** — 9 tech stack categories (QA, Frontend, Backend, AI/LLM, etc.)
- **Experience** — Work timeline (accordion expandable) with key achievements
- **Projects** — Expandable project grid (ready for GitHub integration)
- **Education** — Degree + certifications with highlights
- **Contact** — Contact form (EmailJS ready) + direct info + social links
- **Footer** — Links and copyright

## 🛠️ Tech Stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
- **Animations:** CSS keyframes + IntersectionObserver (no external animation library)
- **Theming:** `next-themes` (dark/light toggle)
- **Email:** EmailJS (configured in `Contact.tsx`)
- **Icons:** Lucide React + custom SVG icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

\`\`\`bash
# Clone the repo
git clone https://github.com/kelkurniawan/myportofolio.git
cd myportofolio

# Install dependencies
npm install

# Start dev server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production

\`\`\`bash
# Build for production
npm run build

# Start production server
npm run start
\`\`\`

## ⚙️ Configuration

### EmailJS Setup (Contact Form)

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Get your \`SERVICE_ID\`, \`TEMPLATE_ID\`, and \`PUBLIC_KEY\`
3. Update in \`components/Contact.tsx\`:
   \`\`\`tsx
   const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
   const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
   const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
   \`\`\`

### Profile Photo

Add your profile photo at \`public/profile.jpg\` and uncomment the Image component in \`components/About.tsx\`.

## 📂 Project Structure

\`\`\`
porto-personal/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page with all sections
│   └── globals.css         # Global styles + animations
├── components/
│   ├── Hero.tsx            # Hero section with typing effect
│   ├── About.tsx           # About section with photo & stats
│   ├── Skills.tsx          # Skills grid
│   ├── Experience.tsx      # Timeline with accordion
│   ├── Projects.tsx        # Project grid
│   ├── Education.tsx       # Education & certifications
│   ├── Contact.tsx         # Contact form + info
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer
│   ├── Reveal.tsx          # Scroll-reveal component
│   ├── CustomCursor.tsx    # Animated cursor (desktop only)
│   └── icons.tsx           # Custom SVG icons
├── lib/
│   ├── data.ts             # All portfolio content (edit here!)
│   └── utils.ts            # Utility functions
├── public/
│   ├── cv/
│   │   └── Michael_CV_v2.pdf
│   └── [profile.jpg]       # Add your photo here
├── CHANGELOG.md            # Version history
├── README.md               # This file
├── LICENSE                 # MIT License
└── package.json
\`\`\`

## 📝 Customization

All portfolio content is centralized in \`lib/data.ts\`:

\`\`\`typescript
export const personalInfo = {
  name: "Michael",
  roles: ["QA Engineer", "Full-Stack Developer", "AI-Augmented Builder"],
  email: "michael.kurniawann21@gmail.com",
  location: "Jakarta, Indonesia",
  // ...
};
\`\`\`

Edit this file to update your info, projects, skills, and experience.

## 🎨 Theming

Colors are defined via CSS custom properties in \`app/globals.css\`:

\`\`\`css
:root {
  --bg: ...;
  --fg: ...;
  --accent: ...;
  /* ... */
}
\`\`\`

Tailwind uses these via \`rgb(var(--accent))\` patterns. Edit \`globals.css\` to customize the color scheme.

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: \`sm: 640px\`, \`md: 768px\`, \`lg: 1024px\`, \`xl: 1280px\`
- All components tested on mobile, tablet, and desktop

## 🚀 Deployment to Vercel

### Option 1: Automatic (Recommended)

1. Push to GitHub ✅ (done)
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import from GitHub → Select this repo
4. Click "Deploy"
5. Vercel auto-deploys on every push to \`main\`

### Option 2: Manual CLI

\`\`\`bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
\`\`\`

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🤝 Contact

- **Email:** michael.kurniawann21@gmail.com
- **GitHub:** [kelkurniawan](https://github.com/kelkurniawan)
- **LinkedIn:** [kelkurniawan](https://linkedin.com/in/kelkurniawan)

---

**Built with ❤️ using Next.js 16 · Ready to deploy with Vercel**
