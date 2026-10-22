# TTech Link - URL Shortener & Link Management Platform

TTech Link is a modern, production-ready URL shortener and link intelligence platform built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **Supabase (PostgreSQL & Auth)**.

---

## 🚀 Key Features

### 1. High-Speed Redirection Engine (`/[shortCode]`)
- Sub-100ms redirection target using HTTP 307 redirects.
- Automated SSRF defenses: blocks `localhost`, `127.0.0.1`, private RFC 1918 subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), and AWS/cloud metadata (`169.254.169.254`).
- Real-time click tracking: captures timestamp, edge-detected country, referrer domain, device type, browser, OS, and bot detection without storing full IP addresses.
- Handles expired links, scheduled links, click-capped links, and disabled/suspended links with dedicated informative status pages.

### 2. Guest & Registered Link Shortening
- **Guest Access:** Anyone can shorten valid HTTP/HTTPS URLs immediately on the homepage without mandatory registration.
- **Registered Accounts:** Custom aliases (`/portfolio`, `/summer-sale`), editable destinations, custom expiration dates, max click limits, and password-protected links.

### 3. Click Analytics (`/dashboard/links/[id]/analytics`)
- Visual time series charts using Recharts.
- Time range filtering: 24 Hours, 7 Days, 30 Days, 90 Days, and All Time.
- Metrics: Total Clicks, Unique Visitor Estimates, Today's Clicks, 7-Day & 30-Day Velocity, Daily Averages.
- Detailed distribution breakdowns: Countries, Referrer Sources, Devices, Browsers, and Operating Systems.

### 4. Custom QR Code Studio (`/qr-code-generator` & Dashboard)
- Real-time client-side QR generation using Reed-Solomon error correction (L, M, Q, H).
- Live color picker for foreground and background colors with built-in contrast validation.
- Lossless vector **SVG** and raster **PNG** downloads.

### 5. Bulk URL Shortening (`/bulk-url-shortener`)
- Process up to 50 URLs in a single batch.
- Paste multiple links or upload CSV spreadsheets.
- Independent row validation with partial error reporting.
- Export results to CSV with built-in CSV formula injection defense.

### 6. UTM Campaign Builder (`/utm-builder`)
- Generate Google Analytics-ready tracking URLs (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`).
- Preserves existing parameters and warns about duplicates.
- 1-click button to directly shorten the campaign link into a TTech Link.

### 7. Administrative Moderation Panel (`/admin`)
- Server-verified role protection (`profiles.role = 'admin'`).
- System-wide metric cards (total links, users, clicks, 24h link velocity, pending abuse reports, suspended links).
- Search and moderate all links platform-wide.
- Review and resolve community abuse and phishing reports.
- User management: suspend and reinstate user accounts.
- Audit trail logging all administrative actions.

---

## 🛠 Technology Stack

- **Framework:** Next.js 14 (App Router, Server Actions, Route Handlers)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS, next-themes (Light & Dark modes)
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS) & Supabase Auth
- **Rate Limiting:** Dual-engine (Upstash Redis REST when configured + In-Memory Token Bucket fallback)
- **Analytics Charts:** Recharts
- **QR Engine:** `qrcode`
- **Validation:** Zod schemas
- **Icons:** Lucide React
- **Testing:** Vitest

---

## 📁 Project Structure

```text
ttech-link/
├── src/
│   ├── app/
│   │   ├── page.tsx                     # Conversion-focused public homepage
│   │   ├── layout.tsx                   # Root layout with Theme & Toast providers
│   │   ├── url-shortener/               # Dedicated shortener tool page
│   │   ├── qr-code-generator/           # QR code generator page
│   │   ├── bulk-url-shortener/          # Bulk URL shortener page
│   │   ├── utm-builder/                 # UTM campaign builder page
│   │   ├── features/                    # Product features overview
│   │   ├── about/                       # About TTech Link
│   │   ├── contact/                     # Contact support
│   │   ├── help/                        # Knowledge base & FAQ
│   │   ├── privacy/                     # Privacy policy
│   │   ├── terms/                       # Terms of service
│   │   ├── report-abuse/                # Abuse reporting form
│   │   ├── login/                       # Account sign in
│   │   ├── signup/                      # Account registration
│   │   ├── reset-password/              # Password recovery
│   │   ├── dashboard/                   # Authenticated user dashboard
│   │   │   ├── page.tsx                 # Links table, filters, CRUD modals
│   │   │   ├── analytics/               # Overall account analytics
│   │   │   ├── qr-code/                 # QR studio inside dashboard
│   │   │   ├── bulk/                    # Bulk shortener inside dashboard
│   │   │   ├── utm-builder/             # UTM builder inside dashboard
│   │   │   ├── tags/                    # Tag management
│   │   │   ├── settings/                # Profile and password settings
│   │   │   └── links/[id]/analytics/    # Per-link granular click analytics
│   │   ├── admin/                       # Protected administration panel
│   │   ├── [shortCode]/route.ts         # High-speed redirect engine
│   │   ├── not-found/                   # Not found page
│   │   ├── expired/                     # Expired link page
│   │   ├── disabled/                    # Disabled / Suspended link page
│   │   ├── scheduled/                   # Scheduled activation page
│   │   ├── verify/                      # Password-protected link unlock screen
│   │   ├── sitemap.ts                   # Dynamic XML sitemap generator
│   │   ├── robots.ts                    # Dynamic robots.txt
│   │   └── api/v1/                      # REST API endpoints
│   ├── components/
│   │   ├── ui/                          # Button, Input, Modal, Badge, Toast, ThemeToggle
│   │   ├── layout/                      # Header, Footer, DashboardLayout
│   │   ├── links/                       # HeroShortener
│   │   ├── qr/                          # QrGenerator
│   │   └── tools/                       # BulkShortenerTool, UtmBuilderTool
│   ├── lib/
│   │   ├── auth/                        # Session verification, admin guards, audit logs
│   │   ├── supabase/                    # Browser client, server client, service-role admin
│   │   ├── urls/                        # Validation, SSRF checks, code generator
│   │   ├── security/                    # CSV formula injection escaping
│   │   ├── rate-limit/                  # Dual-engine sliding-window rate limiter
│   │   └── utils.ts                     # Formatting, base URL resolver, truncation
│   └── types/
│       └── database.ts                  # TypeScript models for Database & Analytics
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql       # Complete schema, triggers, RLS policies & indexes
├── tests/
│   └── unit/                            # Vitest unit test suite
├── .env.example
├── package.json
└── tsconfig.json
```

---

## ⚙️ Environment Configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### Variables:
| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_APP_URL` | Canonical app URL (e.g. `http://localhost:3000` or `https://tlink.app`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anonymous client key |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged server-only service-role key |
| `UPSTASH_REDIS_REST_URL` | *(Optional)* Upstash Redis REST endpoint for distributed rate-limiting |
| `UPSTASH_REDIS_REST_TOKEN` | *(Optional)* Upstash Redis token |
| `ADMIN_BOOTSTRAP_SECRET` | Secret key used once to designate the initial platform administrator |
| `BLOCKED_DOMAINS` | Comma-separated domain blocklist (e.g. `localhost,127.0.0.1,bit.ly`) |

---

## 🗄 Database Setup & Migrations (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard.
3. Paste and run the contents of [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql).
4. This migration automatically:
   - Configures the `profiles`, `links`, `click_events`, `tags`, `link_tags`, `abuse_reports`, and `audit_events` tables.
   - Sets up automatic profile creation triggers upon user registration.
   - Creates the `record_link_click` atomic RPC function.
   - Enables strict PostgreSQL **Row Level Security (RLS)** on all tables.
   - Builds high-performance indexes on short codes, owners, and timestamps.

---

## 🛡 Administrator Bootstrap Procedure

To designate your initial administrator account securely without hardcoding credentials:

1. Register an account through `/signup` (e.g., `admin@yourdomain.com`).
2. Make a POST request to `/api/v1/admin/bootstrap` with your secret:

```bash
curl -X POST http://localhost:3000/api/v1/admin/bootstrap \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@yourdomain.com",
    "secret": "YOUR_ADMIN_BOOTSTRAP_SECRET"
  }'
```

3. The system verifies the secret timing-safely, upgrades the profile to `role = 'admin'`, and logs an audit event. You can now access `/admin`.

---

## 🧪 Testing

Run the automated Vitest test suite:

```bash
npm test
```

Build the production bundle:

```bash
npm run build
```

---

## 🚢 Vercel Deployment

1. Push your repository to GitHub or GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set the Framework Preset to **Next.js**.
4. Configure the environment variables from your `.env.local` in the Vercel dashboard.
5. Deploy! Vercel automatically deploys edge routes and static assets.

