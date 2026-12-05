# Yogita Jha — AI Automation & Full-Stack Software Portfolio

Production-quality Next.js App Router portfolio and lead-generation platform built for **Yogita Jha — AI Engineer, Automation Specialist & Full-Stack Developer**, targeting international SMBs, founders, clinics, service businesses, and agencies (USA, UK, Canada, UAE).

## Technology Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling & UI**: Tailwind CSS v4, custom `shadcn/ui`-style primitives, Space Grotesk + Inter (`next/font/google`), Lucide icons
- **Motion**: Framer Motion with `prefers-reduced-motion` support (`<MotionConfig reducedMotion="user">`)
- **Validation & Forms**: React Hook Form + Zod (`@hookform/resolvers`)
- **Database & Lead Capture**: Supabase (`@supabase/supabase-js`) with Row-Level Security (RLS)
- **SEO**: Dynamic Open Graph & Twitter images (`next/og`), `sitemap.xml`, `robots.txt`, JSON-LD (`Person`, `ProfessionalService`, `FAQPage`), and dedicated SEO service landing pages

## Project Architecture

```text
src/
├── app/
│   ├── admin/                  # Protected lead & integration console
│   ├── api/
│   │   ├── admin/auth/         # Password sign-in / cookie logout
│   │   ├── admin/leads/        # Protected lead listing & status updates
│   │   └── leads/              # Public validated lead submission API
│   ├── privacy/                # Configurable Privacy Policy page
│   ├── projects/[slug]/        # Individual case-study pages
│   ├── services/[slug]/        # SEO-targeted service landing pages
│   ├── terms/                  # Configurable Terms of Service page
│   ├── opengraph-image.tsx     # Dynamic 1200x630 Open Graph preview
│   ├── robots.ts               # Search engine directives
│   └── sitemap.ts              # Dynamic sitemap for all routes
├── components/
│   ├── admin/                  # Admin dashboard client UI
│   ├── home/                   # Home orchestration & service pre-selection
│   ├── layout/                 # Sticky accessible Navbar & Footer
│   ├── projects/               # Reusable ProjectCard & custom UI mockups
│   ├── providers/              # Reduced-motion MotionProvider
│   ├── sections/               # Hero, Services, Industries, Projects, Interactive Demo, About, Process, Packages, FAQ, Contact
│   └── ui/                     # Button, Badge, Card, Input, Select, Textarea
├── config/
│   ├── industries.ts           # 8 industry-specific solution profiles
│   ├── pricing.ts              # Configurable packages & baseline service rates
│   ├── projects.ts             # Centralized portfolio config & review flags
│   ├── services.ts             # 8 core services + SEO landing pages
│   └── site.ts                 # Positioning, navigation, links, process, FAQs, legal info
└── lib/
    ├── admin-auth.ts           # HMAC cookie session verification
    ├── lead-schema.ts          # Shared client/server Zod schemas
    ├── supabase.ts             # Server Supabase client & integration status checker
    └── utils.ts                # Tailwind class merge helper
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure environment variables**:

   Copy `.env.example` to `.env.local` and fill in your credentials:

   ```bash
   cp .env.example .env.local
   ```

3. **Set up Supabase lead storage**:

   - Create a free project in [Supabase](https://supabase.com/).
   - Open the **SQL Editor** and execute [`supabase/schema.sql`](./supabase/schema.sql).
   - Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`.
   - Note: If Supabase is not configured, the inquiry form honestly reports `503 Backend Database Not Configured` instead of pretending a submission succeeded.

4. **Enable the Admin Console (`/admin`)**:

   - Set `ADMIN_DASHBOARD_PASSWORD` (and optionally `ADMIN_SESSION_SECRET`) in `.env.local`.
   - Visit `/admin` to review inquiries, update lead statuses, export CSVs, and verify environment readiness.

5. **Run locally**:

   ```bash
   npm run dev
   ```

## Updating Content & Portfolio Review Workflow

- **Pricing & Packages**: Edit `src/config/pricing.ts`.
- **Services & SEO Landing Pages**: Edit `src/config/services.ts`.
- **Industries**: Edit `src/config/industries.ts`.
- **Contact Links & Legal Info**: Set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_WHATSAPP_URL`, and `NEXT_PUBLIC_BOOKING_URL` in `.env.local`, or edit `src/config/site.ts`.
- **Projects & Approval Workflow**: Edit `src/config/projects.ts`.
  - `Traceable Multi-Agent Research Assistant` has verified HTTP 200 live demo and GitHub URLs enabled publicly.
  - `Resin Atelier` (`https://resinatelier.in/`) is included in `src/config/projects.ts` with `approvedForPublic: false` and `liveUrlVerified: false` because the URL timed out during verification and requires owner approval before public display. Once live and approved, set `liveUrlVerified: true` and `approvedForPublic: true`.

## Integration Readiness Tracker

| Integration | Status | Notes |
| --- | --- | --- |
| Core Portfolio & Case Studies | Functional | All static/dynamic routes built and pre-rendered |
| Interactive Automation Simulation | Functional | Client-side 6-stage simulation, zero paid API calls |
| Traceable Multi-Agent Links | Verified | Live Demo & GitHub returned HTTP 200 |
| Resin Atelier Client Entry | Pending Review | URL timed out; hidden from public showcase until approved |
| Supabase Lead Capture | Ready (Env Required) | Needs `NEXT_PUBLIC_SUPABASE_URL` + keys + `supabase/schema.sql` |
| Protected Admin Console (`/admin`) | Ready (Env Required) | Needs `ADMIN_DASHBOARD_PASSWORD` + Supabase Service Key |
| Direct Contact Links (Email/LinkedIn/WhatsApp) | Configurable | Configured via `NEXT_PUBLIC_*` environment variables |

## Deployment (Vercel / Render)

- **Vercel**: Push to GitHub, import the repository in Vercel, configure environment variables from `.env.example`, and deploy. `vercel.json` includes recommended security headers.
- **Render**: Use `npm run build` as the build command and `npm run start` as the start command with the same environment variables configured.
