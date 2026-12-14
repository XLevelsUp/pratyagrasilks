# KandangiSarees - Luxury Silk Saree E-commerce

A high-performance, SEO-optimized Next.js 14 e-commerce platform for luxury silk sarees.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Monorepo:** pnpm workspaces + Turborepo
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Hosting:** Vercel (two projects: storefront and admin)
- **Language:** TypeScript

## Project Structure

```
kandangisarees/
├── apps/
│   ├── marketing/        # Storefront — kandangisarees.com (port 3300)
│   └── admin/            # Admin portal — admin.kandangisarees.com (port 3310)
├── packages/
│   ├── core/             # Types, roles, brand, categories, validation (no framework code)
│   ├── ui/               # Shared React components (inputs, dialogs, colour picker)
│   ├── auth/             # Supabase clients, AuthProvider, role guard, middleware helper
│   └── config/           # Shared Tailwind preset, tsconfig and ESLint config
├── supabase/             # Database migrations and SQL (shared by both apps)
├── turbo.json
└── pnpm-workspace.yaml
```

## Getting Started

### Prerequisites

- Node.js 20.11+ (CI and Vercel use Node 22, see `.nvmrc`)
- pnpm 9 — run `corepack enable` once, then `pnpm` uses the version pinned in `package.json`

### Installation

1. Clone the repository
2. Install dependencies from the repo root:
   ```bash
   pnpm install
   ```

3. Set up environment variables for each app:
   - Copy `apps/marketing/.env.example` to `apps/marketing/.env.local`
   - Copy `apps/admin/.env.example` to `apps/admin/.env.local`
   - Add your Supabase (and Razorpay / Resend) credentials

4. Run the development servers:
   ```bash
   pnpm dev              # both apps
   pnpm dev:marketing    # storefront only — http://localhost:3300
   pnpm dev:admin        # admin only — http://localhost:3310
   ```

### Other commands

```bash
pnpm build       # build everything
pnpm typecheck   # type-check every app and package
pnpm lint        # lint both apps
```

## Admin Portal

- Staff sign in at `/login` on the admin site; only `ADMIN` and `CASHIER` roles get in (checked in `apps/admin/middleware.ts`).
- `/admin/*` on the storefront 301-redirects to the admin site, so old bookmarks keep working.
- Add `https://admin.kandangisarees.com/auth/callback` (and `http://localhost:3310/auth/callback`) to Supabase → Authentication → URL Configuration → Redirect URLs, or Google sign-in lands on the storefront.

## Key Features

- **Mobile-First Design:** Responsive layouts optimized for all devices
- **SEO Optimized:** Comprehensive metadata, semantic HTML, and performance optimization
- **Server Components:** Leveraging Next.js 14 for optimal performance
- **Type Safety:** Full TypeScript implementation
- **Brand Identity:** Custom color palette (Deep Brown #5F1300, Gold #E8AB16) in `packages/config/tailwind-preset.js`

## Performance Targets

- Lighthouse Score: >90
- Mobile-first responsive design
- Optimized image loading
- Server-side rendering for critical pages

## Deployment

Two Vercel projects, both connected to this repository:

| Vercel project | Root Directory   | Domain                    |
|----------------|------------------|---------------------------|
| Storefront     | `apps/marketing` | kandangisarees.com        |
| Admin          | `apps/admin`     | admin.kandangisarees.com  |

Each app's `vercel.json` already sets the pnpm install and Turborepo build commands. Set each project's environment variables from that app's `.env.example`.

## License

© 2025 KandangiSarees. All rights reserved.
