# Leaf & Spine website

The marketing site for Leaf & Spine: a static site, no framework, served from GitHub Pages at https://leafandspine.app/.

## Pages

| Path | What it is |
|---|---|
| `index.html` | Homepage: hero with the reading-room loop, the shelf, the four rooms, reading tools, the 2027 habit section, Free vs Premium, privacy, FAQ, download |
| `reading-resolution-2027/` | Guide: how to keep a reading resolution, with a minutes-a-day calculator and a year of free classics |
| `calibre-ebook-reader/` | Guide: Calibre's Content server, its OPDS address, and connecting it |
| `self-hosted-ebook-reader/` | Guide: addresses for Kavita, Komga, Calibre-Web, Jellyfin, Audiobookshelf and WebDAV |
| `epub-reader/` | Search page: the EPUB reader |
| `audiobook-reader/` | Search page: the audiobook player |
| `goodreads-storygraph-import/` | Guide: moving a Goodreads or StoryGraph library in, and tracking paper books |
| `support.html`, `privacy.html` | Unchanged content, in the new design |

## Run locally

```bash
python -m http.server 5173
# or
npx serve -l 5173
```

Open http://localhost:5173

## Structure

- `css/site.css`: the page styles. It imports `css/tokens.css` (colours, type, spacing) and `css/base.css` (resets). Change a colour or font in `tokens.css`, not in `site.css`.
- `js/site.js`: the hero loop (plays on screen, pauses off screen, respects reduced motion), the preview dialog, store buttons reordered on Android, and the guide's calculator.
- `img/`: app screens and reading rooms cut from the App Store preview (`*-sm.webp` are half size), the two film stills, icons and share images.
- `media/`: `rooms-loop` (hero, 5 s, no sound) and `app-preview.mp4` (the 30 s App Store preview, web size).
- `fonts/`: Zilla Slab, Spectral and Libre Franklin, self-hosted, with their OFL licences.
- `llms.txt`: a plain summary of the app for AI search tools.

## Deploy

```bash
npm run deploy
```

`predeploy` runs `tools/build-dist.mjs`, which copies the pages and assets into `dist/` and inlines the CSS imports; `gh-pages` publishes `dist/`.

## Domain

The site is served at `https://leafandspine.app/` (registered at Cloudflare, DNS only: four A records to GitHub Pages and a `www` CNAME to `sl-a-sh.github.io`). That address appears in each page's canonical link, Open Graph tags and structured data, and in `sitemap.xml`, `robots.txt` and `llms.txt`.

`CNAME` holds the domain. `tools/build-dist.mjs` copies it into `dist/`, because `gh-pages` replaces the whole published branch on every deploy; without it, each deploy would remove the custom domain. The old `https://sl-a-sh.github.io/leaf-and-spine-website/` address redirects here, so links in older app versions and store listings keep working as long as the repository name and the custom domain setting stay as they are.

## Swapping pictures

Every picture sits in an element with `data-slot` and a `data-alt` describing what belongs there. Replace the file in `img/` with one of the same name and shape (app screens are 732 x 1482, rooms 886 x 1500), or call `hallmarkSlots({ stats: 'img/new-stats.webp' })` in the page.

The previous cinematic scroll site (Lenis, frame sequence, film clips) is in git history.
