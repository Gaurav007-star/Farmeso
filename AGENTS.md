# Project Context — Farmeso Landing Page

## Tech Stack
- React 19 + Vite 7 + TypeScript 5.9
- TailwindCSS v4 + shadcn/ui (New York style)
- Framer Motion (animations), Lenis (smooth scroll)
- Embla Carousel (via shadcn/ui), Lucide React icons
- React Router v7 (client-side routing)

## Routes
| Path | Page | File |
|---|---|---|
| `/` | HomePage | `src/pages/HomePage.tsx` |
| `/about` | AboutPage | `src/pages/AboutPage.tsx` |
| `/service` | ServicePage | `src/pages/ServicePage.tsx` |
| `/products` | ProductsPage | `src/pages/ProductsPage.tsx` |
| `/contact` | ContactPage | `src/pages/ContactPage.tsx` |

## Navbar Links
Home (`/`), About (`/about`), Service (`/service`), Products (`/products`)

## Project Structure
```
src/
  App.tsx              — BrowserRouter, Routes, Lenis setup
  main.tsx             — entry point
  pages/
    HomePage.tsx       — all home sections
    AboutPage.tsx      — about hero, mission/vision, timeline, stats, team, values, CTA
    ServicePage.tsx    — services hero, services grid, process, pricing, CTA
    ProductsPage.tsx   — products hero, features grid, categories, tech stack, CTA
  components/
    sections/          — all landing page sections (Navbar, HeroSection, AboutUs, Service, BenefitsSection, PartnersSection, SplitInnovationSection, TestimonialsSection, AiFeatureSection, BlogInsightsSection, FinalCTASection, Footer)
    ui/                — shadcn/ui components (button, card, avatar, badge, input, sheet, carousel, navigation-menu, scroll-area, separator)
    FadeIn.tsx         — framer-motion scroll animation wrapper
  lib/
    utils.ts           — cn() helper (clsx + tailwind-merge)
    toast.ts           — showToast helpers (success/error/loading/info/dismiss) with dark theme
    lenis.ts           — LenisContext + useLenis hook
  components/
    ScrollToTop.tsx    — scrolls to top via Lenis on route change
    ui/
      Toaster.tsx      — styled react-hot-toast Toaster (dark, top-right, yellow success)
  assets/              — static images (cta.png)
  index.css            — Tailwind v4 config, theme tokens, component classes
```

## Design Tokens

### Colors (from index.css :root)
| Token | Hex | Usage |
|---|---|---|
| `--background` | oklch(0.985 0 0) | neutral-50 section bg |
| `--foreground` | oklch(0.205 0 0) | neutral-900 text |
| `--primary` | oklch(0.5 0.15 142) | green-700 |
| `--accent` | oklch(0.85 0.18 85) | amber-400 |
| `--light` | #F9F9F9 | section backgrounds |
| `--bg-shade-dark` | #181818 | dark cards |
| `--surface` | #F8F9FB | AI feature section bg |
| `--brand-yellow` | #FFE55C | icon hover, accents |
| `--brand-orange` | #FDC55E | carousel next, highlights |
| `--brand-beige` | #C1B098 | nav hover |
| `--brand-light-yellow` | #FFE587 | stat card bg |
| `--brand-gold` | #F9DA8B | blog card bg |

### Typography
- **Sans**: Satoshi (body), **Heading**: Clash Grotesk (h1-h6)
- All h1-h6 use `font-heading` via index.css
- Hero h1: `text-6xl md:text-8xl font-medium leading-[0.9] tracking-tight text-white`
- Section h2: `section-heading` class = `text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.15] mb-8 tracking-tight text-neutral-900`
- Card h3: `text-xl font-medium text-white mb-4 leading-tight` (dark) / `text-neutral-900` (light)
- Body: `text-lg text-neutral-500 font-medium leading-relaxed` / `text-sm leading-relaxed`
- Pill badge: `inline-block px-5 py-2 rounded-full border border-neutral-300 text-sm font-medium mb-8 text-neutral-900`

### Buttons (3 variants)
1. **Hero CTA**: `h-14 pl-8 pr-2 rounded-full bg-white text-black hover:bg-neutral-200 text-lg border-none` + icon `bg-black rounded-full w-10 h-10 flex items-center justify-center` with `ArrowUpRight h-5 w-5`
2. **Dark CTA**: `rounded-full bg-neutral-900 text-white hover:bg-neutral-800 px-8 py-6 text-base h-auto group` + icon `bg-white rounded-full p-1` with `ArrowUpRight h-3 w-3 text-neutral-900`
3. **White-on-dark CTA**: `rounded-full bg-white text-neutral-900 hover:bg-neutral-200 px-8 py-6 h-auto group border-none` + icon `bg-neutral-900 rounded-full p-1` with `ArrowUpRight h-3 w-3 text-white`
4. **Tab pill**: `rounded-full border border-neutral-200 bg-transparent hover:bg-neutral-100 text-neutral-600 px-8 h-10 font-medium text-sm`

### Card Patterns
- **Stat cards (dark)**: `bg-dark rounded-3xl p-8 flex flex-col justify-between h-[280px] group transition-all duration-300` + icon circle `bg-black w-8 h-8 rounded-full group-hover:bg-brand-yellow group-hover:text-black`
- **Stat cards (yellow)**: `bg-brand-light-yellow rounded-3xl p-8 flex flex-col justify-between h-[280px] group transition-all duration-300` + icon circle `bg-black w-8 h-8 rounded-full group-hover:bg-white group-hover:text-black`
- **Feature cards (white)**: `bg-white rounded-2xl p-8 border border-neutral-100 shadow-sm hover:shadow-md transition-all duration-300 group h-full`
- **Image cards**: `rounded-xl overflow-hidden group cursor-pointer` + `img absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105`
- **Glass overlay**: `absolute bottom-8 right-8 p-8 max-w-[360px] bg-white/5 backdrop-blur-xs rounded-xl shadow-2xl` + `border-t border-white/20` divider
- **Benefit cards**: `aspect-3/4 rounded-2xl overflow-hidden group cursor-pointer bg-neutral-900` + number `text-5xl font-medium text-white tracking-tighter leading-none`
- **Blog cards**: `rounded-[2rem] overflow-hidden aspect-4/3 p-10 flex flex-col justify-between hover:-translate-y-1`

### Spacing
- Section padding: `py-[10vh]`
- Container: `max-w-7xl mx-auto px-[30px]`
- Grid gaps: `gap-4` (16px), `gap-5` (20px), `gap-6` (24px), `gap-8` (32px)
- Section header bottom: `mb-16` (64px) or `mb-12` (48px)

### Hover Effects
- Images: `group-hover:scale-105 transition-transform duration-700`
- Cards: `hover:shadow-md transition-shadow duration-300`
- Blog cards: `hover:-translate-y-1 transition-transform duration-300`
- Dark card icons: `group-hover:bg-[rgb(var(--color-brand-yellow))] group-hover:text-black`
- Yellow card icons: `group-hover:bg-white group-hover:text-black`
- Button icons: `group-hover:bg-neutral-200 transition-colors`

### Section Backgrounds
- Default/light: `bg-background` or `bg-[rgb(var(--color-bg-light))]`
- Surface: `bg-[rgb(var(--color-bg-surface))]`
- Dark: `bg-dark`
- Yellow accent: `bg-brand-light-yellow`
- CTA: image + `bg-linear-to-t from-dark via-dark/20 to-transparent`

### Hero Sections (all pages)
Match `HeroSection.tsx` exactly:
- `relative h-screen w-full overflow-hidden`
- Image + `bg-black/40` + `bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-black/20 to-black/80`
- Content: `relative max-w-7xl mx-auto px-[30px] w-full pt-32 pb-[10vh]`
- CTA: Hero CTA variant (white button + black arrow circle)

## Key Conventions
- No inline styles — Tailwind utility classes only
- All sections use `py-[10vh]` vertical padding
- Images use `absolute inset-0 w-full h-full object-cover`
- Icons use lucide-react with consistent sizing (h-10 w-10, h-8 w-8, h-5 w-5, h-3 w-3)
- Arrow-in-circle is the standard decorative pattern for CTAs
- Use `FadeIn` component for scroll-triggered animations
- Lenis provides smooth scrolling (configured in App.tsx)
- Grid layouts are mobile-first

## Navigation Pattern
- Cross-page CTAs: `<Button asChild><Link to="/page">...</Link></Button>`
- Same-page scroll CTAs: `<Button asChild><Link to="#section-id">...</Link></Button>` (add `id="section-id"` to target section)
- Navbar uses `<NavLink>` for active route detection + `<Link>` for CTA buttons
- `ScrollToTop` in App.tsx calls `lenis.scrollTo(0, { immediate: true })` on pathname change

## Build Commands
- `npm run dev` — start dev server
- `npm run build` — tsc + vite build
- `npm run lint` — eslint
- `npm run preview` — preview production build

---

## Session Log — Jun 23 2026

### Button Navigation Links
All CTAs use `<Button asChild><Link to="...">...</Link></Button>`:
- **Home**: HeroSection, AiFeatureSection → `/contact`; BlogInsightsSection → `/service`; FinalCTASection → `/contact`
- **About**: Hero → `/contact`; CTA → `/contact`
- **Service**: Hero → `#services`; Pricing cards → `/contact`; CTA → `/contact`
- **Products**: Hero → `#features`; CTA → `/contact`
- **Contact**: Hero → `#contact-form`; CTA → `#contact-form`

### Section ID Anchors
Added `id="services"` (ServicePage grid), `id="features"` (ProductsPage grid), `id="contact-form"` (ContactPage form section).

### Carousel Button Styling
- **CarouselNext** (all 5 instances): `variant="default"` with `bg-neutral-900 hover:bg-neutral-800 text-white hover:text-brand-orange`
- **CarouselPrevious** (all 4 instances): `variant="outline"` with `text-neutral-900 hover:bg-neutral-200 border-neutral-300`

### Navbar Logo
Replaced "Farmeso" text with `<img src="/logo.png">`.

### Footer → Contact Email Flow
- Footer input saves email to `localStorage("contact_email")` and navigates to `/contact`
- ContactPage reads `localStorage` on mount, pre-fills email field, removes item
- Form submit clears `localStorage` and resets all fields

### Responsiveness Fixes
- **BlogInsightsSection**: Cards `aspect-[4/5] sm:aspect-[3/4]` (taller), padding `p-6 sm:p-10`, headings `text-xl sm:text-2xl md:text-4xl` with no forced `<br />`
- **ServiceSection**: Fixed heights → `h-[50vh]` / `min-h-*`, glass overlays full-width on mobile (`left-4 right-4 sm:left-auto sm:right-8`), no forced `<br />`
- **About Mission & Vision**: Aspect ratio `aspect-[3/4]`, padding `px-8 sm:px-10 py-6 sm:py-8`, titles `text-2xl md:text-3xl`
- **About "Our Impact"**: Grid `grid-cols-1 md:grid-cols-4`

### Hero Pill Badges
All hero section pill badges (About Us, Our Services, Our Platform, Get in Touch) hidden on mobile: `hidden md:inline-block`.

### Service Page Icons
"What We Offer" section icons changed from brand-yellow to `text-white`.

## Session Log — Jun 24 2026

### About Mission & Vision — Desktop Height Fix
Changed `aspect-[3/4]` to `aspect-[3/4] md:aspect-[4/3]` on both cards so they're shorter on desktop. Added `md:mb-10` to h3 and `md:mb-12` to p for more spacing between title and description on large screens.

### Service "Learn More" Link Removed
Removed the standalone "Learn more" text + ArrowRight icon from "What We Offer" service cards since it wasn't an actual link. Cleaned up unused `ArrowRight` import.

### Products "Built for Scale" — Responsive Fix
- Stats row: `flex items-center gap-10` → `flex flex-wrap items-center gap-x-8 gap-y-4 md:gap-10`, dividers `hidden sm:block` with `h-10 md:h-12`
- Description text: `text-lg` → `text-base md:text-lg`
- Tech cards grid: `grid-cols-2 gap-6` → `grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6`

### Blog Section Card Height — Desktop Fix
Card 1 (gold): `aspect-[2/1] sm:aspect-[3/4]` → added `md:aspect-auto` (content-driven height). Card 2 (image): `aspect-[4/5] sm:aspect-[3/4]` → added `md:aspect-auto md:h-full` (stretches to grid row).

### Navbar Active Link Dot
Replaced `bg-black/5 font-semibold` on active state with `after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:rounded-full after:bg-neutral-900`. Inactive hover changed from `hover:bg-black/5` to `hover:text-black/70`.

### Navbar Mobile Contact Button
Updated mobile "Contact us" button to match desktop: added `hover:bg-neutral-800` hover effect and `↗` arrow in white circle.

### Favicon
Changed from `/vite.svg` to `/favicon.png` in `index.html`.
