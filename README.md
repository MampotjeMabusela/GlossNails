# Gloss Nails Liandi

A professional, multi-page marketing website for **Gloss Nails Liandi** — a boutique nail salon at Pebble Rock Golf and Bushveld Estate.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 7 pages: Home, Services, Gallery, About, Booking, Contact, and custom 404
- Booking request & contact forms with Zod validation
- Email notifications via Nodemailer (SMTP)
- Local JSON enquiry backup log (`data/enquiries.json`)
- WhatsApp deep-link handoff after form submission
- Responsive design with arched image frames and brand design tokens
- Honeypot spam protection + rate limiting on API routes

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (587 for TLS, 465 for SSL) |
| `SMTP_USER` | SMTP username / sender email |
| `SMTP_PASS` | SMTP password or app-specific password |
| `OWNER_EMAIL` | Inbox where form submissions are delivered |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number without + (default: 27721803547) |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | Instagram handle without @ |
| `NEXT_PUBLIC_SITE_URL` | Production URL for Open Graph tags |

**Gmail setup:** Enable 2FA, then create an [App Password](https://myaccount.google.com/apppasswords) and use it as `SMTP_PASS`.

Forms will still work without SMTP configured — submissions are saved to `data/enquiries.json` as a backup.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating Business Content

All business information lives in a single file:

```
lib/constants/business.ts
```

Update name, tagline, address, phone, social links, services, pricing, business hours, and testimonials here. Components import from this file — never hardcode business details in components.

## Swapping Placeholder Images

Replace files in `public/images/`:

| File | Purpose |
|---|---|
| `placeholder-hero.jpg` | Home page hero |
| `placeholder-about.jpg` | About page portrait |
| `placeholder-nail-1.jpg` … `placeholder-nail-8.jpg` | Gallery & teasers |
| `og-placeholder.jpg` | Social share / Open Graph image |
| `logo/wordmark.svg` | Logo wordmark |

Images use the arched-frame style — portrait orientation (3:4 ratio) works best. If a file is missing, the UI shows a styled "Add photo" placeholder automatically.

## Project Structure

```
app/                  # Pages & API routes
components/
  layout/             # Navbar, Footer
  sections/           # Page sections & forms
  ui/                 # Reusable UI components
lib/
  constants/          # Business data (single source of truth)
  server/             # Email, storage, rate limiting
  validation/         # Zod schemas
public/images/        # Static images
data/                 # Enquiry backup log (gitignored)
```

## Deployment (Vercel)

1. Push the repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example` in Project Settings → Environment Variables
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain
5. Deploy

**Note:** Vercel serverless functions have ephemeral filesystems. The JSON enquiry log works locally and as a best-effort backup; for production reliability, ensure SMTP is configured so emails are the primary delivery channel.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

Private — client deliverable for Gloss Nails Liandi.
