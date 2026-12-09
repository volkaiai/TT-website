# TechToly website

Company website for **TechToly Solutions Private Limited** ([techtoly.com](https://techtoly.com)), the parent company of ZEZO OS.

Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3002
```

`pnpm build` makes a production build; `pnpm typecheck` checks types.

## Configuration

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for metadata, sitemap and structured data |
| `NEXT_PUBLIC_ZEZO_URL` | ZEZO product site (links are commented out until it is live) |
| `CONTACT_WEBHOOK_URL` | Where contact-form messages are forwarded. Without it the form asks visitors to email instead |

## Where things live

- `src/data/company.ts`: company facts (legal name, emails, CIN, address) and navigation
- `src/data/content.ts`: copy for products, industries, capabilities and company pages
- `src/app/`: one folder per page; industries and capabilities use dynamic `[slug]` routes
- `public/brand/`: logo files

The privacy policy and terms pages are starting drafts and need legal review before launch.
