# BaseCraft — Agent / Contributor Notes

BaseCraft is a **single-purpose** number base converter: binary, octal,
decimal, and hexadecimal, converted live, 100% client-side. This project is
deliberately standalone — it is NOT a page inside a larger multi-tool site.

## Why single-purpose

The SEO strategy for this tool family is **one keyword-matched domain per
tool**. A dedicated `basecraft.<tld>` (or its Netlify subdomain) ranks for
"binary to decimal converter" / "hex converter" style queries far better
than a page buried inside a generic "100 free tools" utility dump. Do not
add other tools, a multi-tool nav, or cross-links to sibling tools into this
repo. If a new converter is needed, it gets its own standalone project, not
a page here.

## Stack

- **Astro** (`^7.0.6`), static output (`output: 'static'`), zero server code.
- **Tailwind v4** via `@tailwindcss/vite` (no `tailwind.config.js` — theme
  tokens live in `src/styles/global.css` under `@theme`).
- **@astrojs/sitemap** for `sitemap-index.xml`.
- 100% client-side logic — the converter runs in a `<script>` block in
  `src/pages/index.astro`, using native `BigInt` for arbitrary-precision
  math. Nothing is uploaded anywhere, ever.
- No other runtime dependencies. This tool does not need ffmpeg, canvas,
  upscaling models, or anything else the sibling AnyConvert tools use — the
  logic here is pure arithmetic and string formatting.

## Design tokens (mandatory — do not deviate)

| Token | Value | Use |
|---|---|---|
| Background | `#FAF6EC` | page background (warm cream) |
| Surface | `#FFFFFF` | cards, inputs |
| Border | `#E8DFC8` | all borders (warm, never gray) |
| Heading text | `#2B2013` | warm espresso brown |
| Body text | `#5C4F3D` | warm brown-gray |
| Accent / CTA | `#C9982E` | links, buttons, active states |
| Accent hover | `#B8860B` | darker gold on hover |

- Headings: **Fraunces** (soft-serif/display), weight 600–700, slightly
  negative letter-spacing.
- Body / UI / buttons: **Inter**.
- Both loaded via Google Fonts `<link>` in `Layout.astro` head, with
  `display=swap`.
- Rounded-xl corners, soft shadows only (never harsh), generous whitespace,
  no gradients, no dark mode. Cream-only aesthetic is the point — this must
  read as a small, confident, premium product, not a generic free-tool site.

## Security

Any user-controlled text rendered via `innerHTML` must go through
`src/lib/escapeHtml.ts` first. The bit-pattern renderer in `index.astro`
uses `textContent` (safe) but the digit characters are still routed through
`escapeHtml()` before being set, per the standing rule across this tool
family — treat that as non-negotiable even when the sink looks safe today.

## iCloud sync hygiene

`node_modules` is renamed to `node_modules.nosync` with a symlink named
`node_modules` pointing at it, so iCloud Drive does not attempt to sync
hundreds of thousands of small package files across devices. Reinstalling:

```bash
rm -rf node_modules node_modules.nosync
npm install
mv node_modules node_modules.nosync
ln -s node_modules.nosync node_modules
```

`tsconfig.json`'s `exclude` list includes **both** `"node_modules"` and
`"node_modules.nosync"` — `astro check` crashes if it walks into the real
`node_modules.nosync` directory through the symlink without that second
entry excluded explicitly.

## Dev

```bash
npm install
npm run dev     # http://localhost:4345
npm run build   # static output to dist/
```

Port **4345** is this tool's assigned dev port (range 4340–4360 reserved
for this standalone-tool family; reelshift uses 4333, others default to
4321 — 4345 was picked to avoid collision with sibling tools running
concurrently).

## Deploy

Netlify, static `dist/` output, no server/functions needed.

```bash
source ~/.claude/credentials/netlify.env
export NETLIFY_AUTH_TOKEN="$NETLIFY_API_KEY"
npm run build
netlify deploy --prod --dir=dist
```

Live at **https://basecraft-769.netlify.app** (the plain `basecraft.netlify.app`
name was already taken, Netlify assigned `-769`). Site is linked via
`.netlify/state.json` (site ID `7f7c21e7-9f1f-4690-abdc-4289ccb2f0f9`).

## Required pages (AdSense eligibility)

`about.astro`, `privacy.astro`, `faq.astro`, and a custom `404.astro` exist
and are linked from the homepage footer on every page. Do not remove these
or make them unreachable from the homepage — they are a hard requirement
across this entire site family, not just nice-to-haves.
