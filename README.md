# Yogita Jha — Interactive 3D AI Automation & Software Development Studio

Interactive 3D portfolio and client acquisition platform built for **Yogita Jha — AI Engineer, Automation Specialist & Full-Stack Developer**, serving international businesses across the USA, UK, Canada, and UAE.

## Technology Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling & Typography**: Tailwind CSS v4 (Light & Dark mode via `ThemeProvider` + `ThemeToggle`), custom `shadcn/ui` primitives, Space Grotesk + Inter + Geist Mono (`next/font/google`)
- **3D & Shaders**: Three.js, React Three Fiber (`@react-three/fiber`), and custom WebGL2 shaders
- **Interactive UI Components**: Customized TypeScript + Tailwind components from [React Bits](https://reactbits.dev/get-started/index) (`PillNav`, `SplitText`, `RotatingText`, `Magnet`, `StarBorder`, `LogoLoop`, `MagicBento`, `SpotlightCard`, `CardSwap`, `TiltedCard`, `ScrollReveal`, `AnimatedContent`, `ScrollStack`, `Lanyard`, `Aurora`)
- **Motion & Smooth Scroll**: GSAP + ScrollTrigger, Framer Motion (`prefers-reduced-motion` aware), and Lenis
- **Lead Capture & Database**: React Hook Form + Zod + Supabase (`@supabase/supabase-js`) with Row-Level Security (RLS)
- **SEO & Metadata**: Dynamic Open Graph & Twitter images (`next/og`), `sitemap.xml`, `robots.txt`, JSON-LD (`Person`, `ProfessionalService`, `FAQPage`), and dedicated SEO service landing pages

## Project Architecture

```text
src/
├── app/
│   ├── admin/                  # Protected lead & integration readiness console
│   ├── api/                    # Lead capture & admin authentication API routes
│   ├── privacy/ & terms/       # Configurable legal pages
│   ├── projects/[slug]/        # Case-study pages with ScrollReveal & device mockups
│   ├── services/[slug]/        # SEO-targeted service landing pages
│   ├── opengraph-image.tsx     # Dynamic 1200x630 Open Graph card
│   ├── robots.ts & sitemap.ts  # Search engine crawling & sitemap
├── components/
│   ├── animations/             # LenisProvider (respects reduced motion)
│   ├── react-bits/             # Customized React Bits TS+Tailwind primitives
│   ├── three/                  # AICoreScene (R3F) & DeveloperLanyardBadge (3D physics badge)
│   ├── sections/               # Hero, Workflow, Services Bento, Tech Loop, Projects, About, Industries, Process, Packages, FAQ, Contact
│   ├── projects/               # Reusable TiltedCard ProjectCard & miniature app previews
│   ├── layout/                 # Floating PillNav + Staggered mobile drawer & Footer
│   └── ui/                     # Accessible shadcn/ui-style primitives
├── config/                     # Centralized theme, site, services, industries, pricing & projects
├── hooks/                      # Viewport capability, WebGL detection & reduced-motion hooks
└── lib/                        # Zod validation schemas, Supabase client & admin HMAC auth
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   Copy `.env.example` to `.env.local` and configure Supabase + admin credentials:

   ```bash
   cp .env.example .env.local
   ```

3. **Set up Supabase lead storage**:

   - Create a free project in [Supabase](https://supabase.com/).
   - Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
   - Populate `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.

4. **Run locally**:

   ```bash
   npm run dev
   ```

## Integration Status & Remaining Configuration

| Integration | Status | Notes |
| --- | --- | --- |
| 3D Hero AI Core & Interactive Workflow | Functional | Includes WebGL/reduced-motion fallbacks & viewport pausing |
| 3D Developer Lanyard Badge (`#about`) | Functional | Drag/flip Three.js physics badge with static fallback on mobile |
| Portfolio, Case Studies & SEO Pages | Functional | 34 prerendered/dynamic App Router routes |
| Traceable Multi-Agent Links | Verified | Live Demo & GitHub returned HTTP 200 |
| Resin Atelier Client Entry | Pending Review | URL timed out during check; `approvedForPublic: false` in `src/config/projects.ts` |
| Direct Contact & Calendly Links | Configured | Email, Phone, LinkedIn, GitHub & Calendly active in `src/config/site.ts` |
| Supabase Lead Capture & `/admin` | Env Required | Needs Supabase URL/keys + `ADMIN_DASHBOARD_PASSWORD` in `.env.local` |

## Deployment (Vercel / Render)

- **Vercel**: Connect the GitHub repository, add environment variables from `.env.example`, and deploy (`vercel.json` sets security headers).
- **Render**: Build with `npm run build` and start with `npm run start`.
