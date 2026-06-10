# Portfolio — Nazhif Setya Nugroho

Personal portfolio site. Next.js 15 (App Router, static export) + Tailwind CSS v4.

## Editing content

All copy lives in [`content/data.ts`](content/data.ts) — name, tagline, highlights, case studies, contact. Components in `app/` only render it; you should rarely need to touch them.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & deploy

```bash
npm run build    # static export to out/
```

Deploy `out/` anywhere static. Zero-config options:

- **Cloudflare Pages** — connect the GitHub repo, build command `npm run build`, output dir `out`
- **Vercel** — `npx vercel` from the repo root (auto-detects Next.js)

## Content rules

Client/employer work is anonymized by domain and described at architecture level only — no company names, client names, product names, internal hostnames, or infrastructure identifiers. Personal projects (NEMORIS, PromtSidecar) are named.
