# Plumbing Service Singapore

A modern, production-ready landing page for a professional plumbing service in Singapore, built with Vite, React 18, TypeScript, and TailwindCSS.

## 🚀 Features

- ⚡️ **Fast Response** - Optimized performance with Vite
- 🎨 **Modern Design** - Professional dark theme with energetic brand colors
- 📱 **Mobile-First** - Fully responsive with sticky mobile CTAs
- ♿ **Accessible** - WCAG AA compliant with semantic HTML
- 🎯 **Conversion-Focused** - Multiple CTAs and clear service offerings
- 🔍 **SEO Optimized** - Proper meta tags and semantic structure

## 🎨 Design System

### Colors
- **Primary** (#FF6B35) - Energetic orange for CTAs and brand
- **Secondary** (#004E89) - Professional blue for trust
- **Accent** (#00D9FF) - Electric cyan for WhatsApp CTAs
- **Background** (#0A0E27) - Deep navy-black base
- **Surface** (#1A1F3A) - Elevated sections and cards

### Typography
- **Font Family**: Inter
- **Headings**: Weight 700
- **Body**: Weight 400
- **Labels**: Weight 500

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Header.tsx       # Navigation with mobile menu
│   ├── HeroSection.tsx  # Hero with 60-min guarantee
│   ├── ServiceSelector.tsx  # Visual problem selector grid
│   ├── WhyChooseUs.tsx  # Trust pillars
│   ├── ServiceAreas.tsx # Singapore district coverage
│   ├── RecentJobs.tsx   # Portfolio gallery
│   ├── ContactBooking.tsx  # WhatsApp + form
│   └── Footer.tsx       # Footer with mobile sticky CTA
├── lib/
│   └── siteContent.ts   # All copy and data (type-safe)
├── App.tsx              # Main app composition
├── main.tsx             # App entry point
└── index.css            # Global styles + Tailwind
```

## 🎯 Key Sections

1. **Hero** - Emergency response promise with 60-minute guarantee
2. **Service Selector** - 8 common plumbing issues with visual icons
3. **Why Choose Us** - 4 trust pillars (response time, licensing, coverage, expertise)
4. **Service Areas** - Singapore district coverage with response times
5. **Recent Jobs** - Before/after gallery of completed work
6. **Contact Booking** - Dual-path (WhatsApp instant + callback form)

## 🔧 Customization

All content is centralized in `src/lib/siteContent.ts` for easy updates:
- Phone numbers
- Service descriptions
- District coverage
- Testimonials
- Pricing information

## 📱 Mobile Optimization

- Sticky bottom CTA bar on mobile
- Hamburger menu with smooth transitions
- Touch-friendly tap targets (minimum 44x44px)
- Optimized images from Unsplash CDN

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on icon-only buttons
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Focus visible states on all interactive elements

## 🚢 Deployment

Optimized for Vercel deployment:

```bash
npm run build
```

The `dist/` folder contains the production build ready for deployment.

## 📄 License

MIT License - Built with MonstarX template

---

**Emergency Plumbing Service Singapore** - Fast, honest, reliable. 🔧
