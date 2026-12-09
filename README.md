# saasartist.com

Personal portfolio and blog site for Sai Teja Gangapuram.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + CSS Variables (shadcn pattern)
- **Blog:** MDX via next-mdx-remote
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## Development

```bash
# From monorepo root
pnpm install
pnpm --filter saitejg-me dev
```

## Build

```bash
pnpm --filter saitejg-me build
```

## Vercel Deployment

Create a new Vercel project with these settings:
- **Root Directory:** `apps/saitejg-me`
- **Framework Preset:** Next.js
- **Build Command:** `next build`
- **Output Directory:** `.next`
- **Install Command:** (leave blank — auto-detects pnpm)
- **Node.js Version:** 20.x

### Custom Domain
Add `saasartist.com` as a custom domain in Vercel project settings and update DNS accordingly.

## Blog Posts

Add MDX files to `content/blog/` with frontmatter:

```mdx
---
title: "Post Title"
date: "2026-02-11"
description: "Post description"
tags: ["tag1", "tag2"]
---

Your content here...
```
