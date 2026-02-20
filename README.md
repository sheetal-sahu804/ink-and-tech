# Ink & Tech (Astro)

Production-ready static publishing website built with Astro, TypeScript, Tailwind CSS, and minimal React islands.

## Tech

- Astro + TypeScript
- Tailwind CSS (via `@tailwindcss/vite`)
- React islands (`@astrojs/react`) for `/books` search + filters
- Astro Content Collections + Zod schemas
- MDX blog content
- SEO basics: canonical tags, OpenGraph tags, sitemap, RSS

## Install and run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type/content checks:

```bash
npm run check
```

## Content model

All content is file-based in `src/content`.

- Editions: `src/content/editions/*.md`
- Books: `src/content/books/*.md`
- Blog posts: `src/content/blog/*.mdx`

Schemas are in `src/content.config.ts`.

## Add a new edition

1. Create a file in `src/content/editions/`.
2. Add required frontmatter fields from the `editions` schema.
3. Set `order` for listing position and optional `featured` flag.

## Add a new book

1. Create a file in `src/content/books/`.
2. Add required frontmatter from the `books` schema.
3. Ensure `editionSlug` matches an existing edition `slug`.
4. Add optional `samplePdfUrl` and `buyLinks` when available.

## Add a new blog post

1. Create a `.md` or `.mdx` file in `src/content/blog/`.
2. Add fields from the `blog` schema.
3. Set `draft: false` to publish.

## SEO and feeds

- Base meta and OpenGraph tags: `src/components/SeoHead.astro`
- Canonical URLs: passed from each page layout usage
- Sitemap: enabled via `@astrojs/sitemap` in `astro.config.mjs`
- RSS feed: `src/pages/rss.xml.ts`

Set your real production domain in `astro.config.mjs` (`site`).

## Deploy

### Netlify

1. Push repo to GitHub.
2. Create a new Netlify site from the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`

### Cloudflare Pages

1. Connect repo in Cloudflare Pages.
2. Framework preset: Astro
3. Build command: `npm run build`
4. Output directory: `dist`

## Main structure

- `src/layouts/BaseLayout.astro`
- `src/components/*`
- `src/pages/*`
- `src/content/*`
- `src/content.config.ts`
