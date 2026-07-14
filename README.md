# Security writeups — Nicolas Bohorquez

A small, fast blog for offensive-security writeups: retired Hack The Box
machines, web-exploitation notes, and methodology. Built with Next.js (App
Router) + a static Markdown pipeline.

**Live:** _add your Vercel URL here after the first deploy_

## Stack

- **Next.js 16** (App Router, statically generated)
- **Tailwind CSS v4** + `@tailwindcss/typography`
- **remark / rehype** Markdown pipeline with `rehype-highlight` for code

## Add a writeup

1. Copy the template:
   ```bash
   cp content/writeups/_template.md content/writeups/my-box.md
   ```
2. Fill in the frontmatter and body. Screenshots go in `public/img/<box>/`.
3. Confirm the box is **retired** (or the challenge released) — see the rule below.
4. Remove `draft: true` from the frontmatter.
5. Commit and push — Vercel redeploys automatically.

Files starting with `_` and any post with `draft: true` are hidden from the site.

### The rule

**Retired content only.** Hack The Box forbids writeups of active machines.
Every published post must cover a retired machine or a released challenge.

## Develop

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Deploy to Vercel

The zero-config path (matches how floraluz-web and the map projects are hosted):

```bash
npm i -g vercel   # once
vercel            # first run links + creates the project
vercel --prod     # promote to production
```

Or import the GitHub repo at [vercel.com/new](https://vercel.com/new) and every
push to `main` ships automatically. No environment variables required.

## Project layout

```
app/
  page.tsx                 Landing / about
  writeups/page.tsx        Writeups index
  writeups/[slug]/page.tsx Individual writeup (static)
  globals.css              Theme + code highlighting
content/writeups/          Markdown posts (_template.md is the skeleton)
lib/posts.ts               Frontmatter + listing
lib/markdown.ts            Markdown → HTML pipeline
```
