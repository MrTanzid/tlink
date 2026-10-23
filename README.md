# TLink - Modern URL Shortener & Link Intelligence Platform

> **TLink** is a privacy-first link management platform and URL shortener built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase (PostgreSQL & Auth)** with optional **Upstash Redis** acceleration.

- **Production URL:** [https://tlink.bond](https://tlink.bond)
- **Official Support:** [support@tlink.bond](mailto:support@tlink.bond)
- **Companion Suite:** [TTech Online Tools](https://ttech.bond) (410+ free browser tools)

---

## Key Features

### 1. High-Speed Edge Redirection (`/[shortCode]`)
- Sub-50ms edge redirection using HTTP 307 temporary redirects to preserve request methods and avoid browser caching dead-ends.
- Automated SSRF defenses: blocks `localhost`, `127.0.0.1`, private RFC 1918 subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), and cloud metadata (`169.254.169.254`).
- Real-time click tracking: captures timestamps, edge-detected cities and countries, referrer domains, device categories, browsers, and operating systems without storing full IP addresses.
- Status protection: dedicated status pages for expired links, scheduled links, click-capped links, and disabled/suspended links.

### 2. Precise Geographic Location Tracking (City + Country)
- Captures precise visitor cities (e.g., `New York`, `Tokyo`, `London`, `Dhaka`) and countries using edge infrastructure headers (`x-vercel-ip-city`, `cf-ipcity`, `x-vercel-ip-country`).
- Native `Intl.DisplayNames` country resolution with zero bundle weight.
- Interactive location toggle: view by **City & Country**, **Cities Only**, or **Macro Countries**.
- Dual-layer telemetry: real-time Upstash Redis buffer merged with PostgreSQL events.

### 3. Device & OS Dynamic Routing
- Inspects visitor User-Agent at edge speed (<15ms).
- Automatically routes iOS visitors to the Apple App Store, Android visitors to Google Play, and desktop visitors to the web landing page from a single short link.

### 4. OpenGraph Social Preview Customizer
- Intercepts bot crawlers (Discordbot, Twitterbot, LinkedInBot, WhatsApp).
- Injects custom social preview cards (`og:title`, `og:description`, `og:image`) without requiring changes to destination servers.

### 5. Link-in-Bio Micro Pages (`/bio/[handle]`)
- Create single-page mobile profile hubs (similar to Linktree) directly from the dashboard.
- Customizable themes (Obsidian, Midnight, Emerald, Minimal), avatar uploads, verified social buttons, and custom highlight cards.

### 6. Vector QR Code Studio (`/qr-code-generator` & Dashboard)
- Lossless vector **SVG** and raster **PNG** downloads up to 2000x2000 px.
- Configurable Reed-Solomon error correction levels (L, M, Q, H).
- Live interactive phone camera simulator to test scannability before print runs.

### 7. Autopilot Destination Health Monitor
- Automated broken link detector that pings destination servers.
- Warns link owners about 404 dead ends, 500 errors, or server timeouts.

### 8. Bulk URL Shortening & UTM Campaign Builder
- Shorten up to 50 links simultaneously via batch pasting or CSV spreadsheet upload with CSV formula injection defenses.
- Google Analytics-ready UTM campaign builder (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`).

### 9. Administrative Moderation Panel (`/admin`)
- Role-protected moderation view (`profiles.role = 'admin'`).
- Platform-wide telemetry, user account suspension/reinstatement, link disabling, and abuse report resolution.

---

## Technology Stack

- **Framework:** Next.js 14.2 (App Router, Server Actions, Route Handlers)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS, next-themes (Light & Dark modes)
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS) & Supabase Auth
- **Caching & Rate Limiting:** Dual-engine (Upstash Redis REST + in-memory fallback)
- **Charts:** Recharts
- **Icons:** Lucide React

---

## Getting Started

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/MrTanzid/tlink.git
cd tlink
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your configuration:

```env
NEXT_PUBLIC_APP_URL=https://tlink.bond

# Supabase Authentication & Database
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Optional: Upstash Redis for edge caching & rate limiting
UPSTASH_REDIS_REST_URL=https://your-redis.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-token

# Admin Bootstrap Secret
ADMIN_BOOTSTRAP_SECRET=your-secure-secret
```

### 3. Database Setup

Apply the SQL migration scripts in your Supabase SQL Editor in order:
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_cutting_edge_features.sql`
3. `supabase/migrations/003_city_location_tracking.sql`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build

```bash
npm run build
npm run start
```

---

## Deployment on Vercel

1. Push your repository to GitHub: `git push -u origin main`
2. Import the project into [Vercel](https://vercel.com).
3. Configure the Environment Variables matching `.env.local`.
4. Deploy! Next.js 14 will automatically optimize all 51 static and dynamic routes.

---

## License

This project is proprietary software developed for **TLink** ([https://tlink.bond](https://tlink.bond)). All rights reserved.
