# Pleazify

Marketing site for **Pleazify** — a done-for-you AI assistant for small businesses. Single-page waitlist site (Next.js App Router, TypeScript, Tailwind CSS) with a Formspree-powered sign-up form. Static export, ready for Vercel.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
# Edit .env.local and set your Formspree endpoint
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Formspree env var

The beta waitlist posts to Formspree. The project default is already set:

```bash
NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/mdezgwgo
```

Copy `.env.example` to `.env.local` for local overrides. On Vercel, set the same variable (or rely on the default in `next.config.ts`). Never commit private API keys — this Formspree form URL is a public client endpoint.

### Scripts

| Command        | Description                      |
| -------------- | -------------------------------- |
| `npm run dev`  | Start local dev server           |
| `npm run build`| Static export to `out/`          |
| `npm run lint` | Run ESLint                       |

## Deploy on Vercel (auto-deploy from GitHub)

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import the GitHub repo `kylemcinnes/pleazify`.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variable:
   - `NEXT_PUBLIC_FORM_ENDPOINT` = your Formspree URL
5. Deploy. Every push to `main` auto-deploys.

This project uses `output: "export"` (static). Vercel serves the generated static files with no server runtime required.

## Connect custom domain `pleazify.com`

1. In the Vercel project → **Settings** → **Domains**.
2. Add `pleazify.com` and `www.pleazify.com` if you want both.
3. At your DNS provider, add the records Vercel shows (usually an A record for apex and CNAME for `www`).
4. Wait for DNS to propagate; Vercel issues HTTPS automatically.

## Editing copy

All marketing copy lives in one file:

```
src/content.ts
```

Update headlines, FAQ, form labels, etc. there without touching components.

## Project structure

```
src/
  app/           # App Router pages (home + /privacy)
  components/    # Nav, form, FAQ, etc.
  content.ts     # All site copy
public/          # Favicon + Open Graph image
```

## Privacy & contact

- Privacy page: `/privacy`
- Contact: `hello@pleazify.com`
