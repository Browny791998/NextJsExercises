# Metadata File Conventions

All metadata files live in `src/app/`. Next.js automatically picks them up and injects the correct `<link>` / `<meta>` tags into `<head>` — no manual wiring needed.

---

## Two ways to provide each file

| Approach | How | When to use |
|----------|-----|-------------|
| **Static** | Drop a real image/text file (`.ico`, `.png`, `.jpg`, `.xml`, `.txt`) into `app/` | File never changes; no build-time logic needed |
| **Generated** | Export a default function from a `.ts` / `.tsx` file | Image needs dynamic text, colours, or data at request time |

This project uses **generated** files for everything except `favicon.ico` (already present as a static file).

---

## Files Added

```
src/app/
├── favicon.ico             ← static (pre-existing) — served at /favicon.ico
├── icon.tsx                ← generated 32×32 PNG app icon
├── apple-icon.tsx          ← generated 180×180 PNG for iOS home screen
├── opengraph-image.tsx     ← generated 1200×630 PNG for link previews
├── twitter-image.tsx       ← generated 1200×630 PNG for Twitter/X cards
├── sitemap.ts              ← generated /sitemap.xml
└── robots.ts               ← generated /robots.txt
```

---

## App Icons

### `favicon.ico` — static

Already present in `src/app/favicon.ico`. Next.js serves it automatically at `/favicon.ico` and adds `<link rel="icon">` to `<head>`.

**Test:** Open [http://localhost:3000](http://localhost:3000) and check the browser tab.

---

### `icon.tsx` — generated (32×32)

Uses `ImageResponse` from `next/og` to draw a dark rounded square with the letter **N**.

Required exports:

```ts
export const size = { width: 32, height: 32 };
export const contentType = "image/png";
export default function Icon() { ... }
```

Next.js injects:
```html
<link rel="icon" href="/icon?..." sizes="32x32" type="image/png" />
```

**Test:** Visit the raw URL — [http://localhost:3000/icon](http://localhost:3000/icon)  
You should see the 32×32 PNG image directly.

---

### `apple-icon.tsx` — generated (180×180)

Same pattern, larger canvas for iOS "Add to Home Screen".

Next.js injects:
```html
<link rel="apple-touch-icon" href="/apple-icon?..." sizes="180x180" type="image/png" />
```

**Test:** [http://localhost:3000/apple-icon](http://localhost:3000/apple-icon)

---

## Open Graph & Twitter Images

Both use the same `ImageResponse` API and the same `1200×630` dimensions (standard for social share cards).

### `opengraph-image.tsx`

Generates the image shown when the site URL is pasted into Slack, Discord, WhatsApp, LinkedIn, etc.

Required exports:

```ts
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Next.js App";
export default function OgImage() { ... }
```

Next.js injects into `<head>`:
```html
<meta property="og:image" content="/opengraph-image?..." />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Next.js App" />
```

**Test:** [http://localhost:3000/opengraph-image](http://localhost:3000/opengraph-image)

To see the `<meta>` tags, view page source (`⌘U` / `Ctrl+U`) and search for `og:image`.

---

### `twitter-image.tsx`

Same shape as OG image but styled for Twitter/X cards.

Next.js injects:
```html
<meta name="twitter:image" content="/twitter-image?..." />
<meta name="twitter:image:alt" content="Next.js App" />
```

**Test:** [http://localhost:3000/twitter-image](http://localhost:3000/twitter-image)

---

### Verify both meta tags at once

```bash
curl -s http://localhost:3000 | grep -E 'og:image|twitter:image'
```

---

## SEO

### `sitemap.ts` — generates `/sitemap.xml`

Returns a `MetadataRoute.Sitemap` array. Next.js serialises it into valid XML at build time (or on-demand in dev).

```
http://localhost:3000/sitemap.xml
```

Expected output:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com</loc>
    <lastmod>2026-...</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1</priority>
  </url>
  ...
</urlset>
```

**To add a new page** to the sitemap, append an entry to the returned array:

```ts
{
  url: "https://example.com/about",
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.7,
}
```

---

### `robots.ts` — generates `/robots.txt`

Returns a `MetadataRoute.Robots` object. Current config:

- **Allow** all crawlers on `/`
- **Disallow** `/api/` and `/dashboard/`
- Points crawlers to `/sitemap.xml`

```
http://localhost:3000/robots.txt
```

Expected output:

```
User-Agent: *
Allow: /
Disallow: /api/
Disallow: /dashboard/

Sitemap: https://example.com/sitemap.xml
```

---

## Placing images at the route level

All files above live at the root `app/` level and apply to every page. You can also place them inside any route segment to scope them:

```
src/app/
├── opengraph-image.tsx          ← default OG image for all pages
└── blog/
    └── [slug]/
        └── opengraph-image.tsx  ← overrides OG image for /blog/:slug pages
```

The most specific file wins — a route-level image overrides the root-level one.

---

## Static file equivalents

If you ever want to replace a generated file with a static asset, just drop the file in `app/` with the correct name and remove the `.tsx`/`.ts` version:

| Generated file | Static equivalent |
|----------------|------------------|
| `icon.tsx` | `icon.png` / `icon.svg` |
| `apple-icon.tsx` | `apple-icon.png` |
| `opengraph-image.tsx` | `opengraph-image.png` / `.jpg` |
| `twitter-image.tsx` | `twitter-image.png` / `.jpg` |
| `sitemap.ts` | `sitemap.xml` |
| `robots.ts` | `robots.txt` |

---

## Key Rules

1. **Filename is the convention** — the file must be named exactly `icon`, `opengraph-image`, etc. Custom names are ignored.
2. **`size` and `contentType` exports are required** for generated image files — Next.js uses them to set response headers and `<link sizes="...">`.
3. **`alt` export on OG/Twitter images** populates `og:image:alt` and `twitter:image:alt` — important for accessibility and screen readers on social platforms.
4. **Sitemap and robots are build-time by default** — in production, they are generated once at build. Use `export const dynamic = "force-dynamic"` if you need them to reflect live database data on every request.
5. **Replace `https://example.com`** in `sitemap.ts` and `robots.ts` with your real domain before deploying.
