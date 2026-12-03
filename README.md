# Hugo instructions

This site is built with [Hugo](https://gohugo.io/) (**Extended**) using the Hugo Blox "Academic CV"
template (Tailwind CSS v4). It is extended by custom shortcodes in `layouts/shortcodes/` and a
global stylesheet in `assets/css/custom.css` that add certificate timelines, Fancybox galleries, a
GitHub terminal-style widget, embedded PDFs, an AWG wire calculator and a chemistry sandbox.

## Prerequisites

| Tool          | Requirement                                   |
| ------------- | --------------------------------------------- |
| Hugo Extended | `>= 0.156.0` (0.160.0 used locally)           |
| Go            | `>= 1.19` (Hugo Modules / themes)             |
| Node.js       | `>= 22` (Tailwind CLI, postcss, autoprefixer) |
| pnpm          | `>= 10` (project uses pnpm, not npm)          |

> The Hugo **Extended** flavour is mandatory. The theme is loaded as a **Hugo Module**
> (`go.mod` → `github.com/HugoBlox/kit/...`), so Go and a network connection are required on the
> first build to populate the module cache.

## How to build

### 1. Install dependencies

```bash
go mod download   # Hugo modules (HugoBlox blox / slides / netlify)
pnpm install      # JS toolchain (Tailwind v4, postcss, autoprefixer, pagefind)
```

### 2. Run the local development server (hot reload)

```bash
hugo server
```

or the npm script equivalent:

```bash
pnpm run dev      # = hugo server --disableFastRender
```

The site is served at `http://localhost:1313`.

### 3. Production build

```bash
hugo --gc --minify
pnpm run pagefind   # builds the Pagefind search index from public/

# or just:
pnpm run build      # = hugo --minify && pnpm run pagefind
```

The generated static site is written to `public/`.

#### Search configuration (Pagefind)

- `pagefind.yml` — Pagefind CLI configuration (`site`, `root-selector`, `exclude`, `max_fragments`)
- `scripts/add-pagefind-body.js` — adds `data-pagefind-body` to every HTML page so Pagefind indexes the full site (runs automatically via `pnpm run prepare-pagefind`)
- `pnpm run prepare-pagefind` — runs the body-tag fix script
- `pnpm run pagefind` — runs `prepare-pagefind` then builds the search index

Pagefind indexes pages that have the `data-pagefind-body` attribute. Without it, only a subset of pages (those where the theme already adds the attribute) are searchable.

### 4. Deploy

- **GitHub Pages** (default): push to the `hugo` branch — `.github/workflows/hugo.yaml`
  builds and publishes automatically. The target host is read from `hugoblox.yaml`
  (`deploy.host: github-pages`).
- **Netlify**: `netlify.toml` is already configured (Hugo 0.160.0, Node 22, pnpm, publish dir `public`).
- **SEO & Analytics**:
  - [Google Analytics](https://analytics.google.com/analytics/web/) (`G-CFG663N58C`)
  - [Google Search Console](https://search.google.com/search-console?resource_id=https%3A%2F%2Fcreciunel.github.io%2F)
  - [Bing Webmaster Tools](https://www.bing.com/webmasters/home?siteUrl=https://creciunel.github.io/)
  - [Microsoft Clarity](https://clarity.microsoft.com/) (`vypr1kv5vh`)

### 5. Configuration pointers

| File                              | What it controls                                        |
| --------------------------------- | ------------------------------------------------------- |
| `config/_default/hugo.yaml`       | Site identity, theme, baseURL, Markdown, math, mermaid  |
| `config/_default/menus.yaml`      | Navbar links and their order (`weight`)                 |
| `config/_default/module.yaml`     | Hugo Module imports & directory mounts                  |
| `data/authors/me.yaml`            | Biography fields (avatar, education, skills, awards)    |
| `content/_index.md`               | Homepage section blocks (landing page)                  |
| `hugoblox.yaml`                   | Template metadata + deploy target (`github-pages`)      |

## Project structure

```
./
├── config/_default/    # site configuration (hugo.yaml, menus.yaml, module.yaml, ...)
├── content/
│   ├── _index.md       # homepage (landing page built from section blocks)
│   ├── experience.md   # memberships / certifications / awards page
│   ├── authors/        # profile definitions (bio blocks)
│   ├── blog/           # news posts (one folder per post, index.md inside)
│   ├── publications/   # papers (index.md + cite.bib + featured image)
│   ├── events/         # talks / conferences
│   ├── projects/
│   └── slides/
├── layouts/shortcodes/ # custom shortcodes (documented below)
├── assets/css/custom.css
├── static/uploads/     # public files: PDFs, resume.pdf
└── data/authors/me.yaml
```

## Content authoring rules

Every post is a **page bundle**: a kebab-case folder (`content/blog/my-post/`) containing an
`index.md` plus its images/PDFs.

Minimal front matter:

```yaml
---
title: "Post Title"
date: 2026-01-05T10:00:00+03:00
summary: "Short card excerpt (< 160 chars)."
draft: false
authors:
  - "me"
categories: [embedded]
tags: [sensor, fpga]
image:
  caption: "Optional caption for the featured image"
  focal_point: "Smart"
---
```

- **One post = one folder + `index.md`.** Use kebab-case folder names — no spaces or diacritics.
- Put images next to the `index.md` and reference them **relatively** (`featured.jpg`,
  `photos/img1.jpg`). A file named `featured.*` is used as the list/preview image.
- `draft: false` is required for the post to render in production.
- Raw HTML inside Markdown is allowed (`markup.goldmark.renderer.unsafe: true`); it must be valid.
- Math (`$$ ... $$`) and Mermaid code fences are enabled — prefer them over static images.
- Always run `hugo server` before committing: it validates front matter, internal links and shortcodes.

## Design and rules

### Global color code

The site-wide accent is the theme primary color (**`--color-primary-500`**; `#3b82f6` in the default
pack). Light/dark mode follows the OS
(`theme.mode: system`); every card/terminal must provide both `bg-...` and `dark:bg-...` variants.
Keep the palette consistent — do not introduce new random colors in content or custom CSS.

Base surfaces:

| Token            | Hex                    | Usage                                  |
| ---------------- | ---------------------- | -------------------------------------- |
| `FFFFFF`         | `#ffffff`              | Base background (light), logo boxes    |
| `slate-50`       | `#f8fafc`              | Terminal/panel background (light)      |
| `slate-100/200`  | `#f1f5f9` / `#e2e8f0`  | Subtle fills, buttons, borders (light) |
| `slate-400/500`  | `#94a3b8` / `#64748b`  | Muted labels, meta text, captions      |
| `slate-700`      | `#334155`              | Borders/buttons (dark)                 |
| `slate-800/900`  | `#1e293b` / `#0f172a`  | Card/terminal backgrounds (dark)       |

Semantic colors:

| Token             | Hex                         | Usage                                            |
| ----------------- | --------------------------- | ------------------------------------------------ |
| Primary-500      | `#3b82f6`                   | Theme accent: timeline dots, links, verify      |
| Green `#48bb78`   | `#48bb78`                   | Education certificates (`type="education"`)      |
| Blue-600          | `#2563eb`                   | GitHub Stats user values                         |
| Purple-600        | `#9333ea`                   | GitHub Stats org values                          |
| Green-100/400/700 | `#dcfce7` / `#4ade80` / `#15803d` | Success/OK state, activity text          |
| Red-600           | `#dc2626`                   | DANGER / fire hazard, terminal dot               |
| Red-100/700       | `#fee2e2` / `#b91c1c`       | CRITICAL state (background / text)               |
| Orange-500        | `#f97316`                   | CAUTION / overheating                            |
| Yellow-400        | `#facc15`                   | WARNING (voltage drop > 3%)                      |
| Sky-400           | `#38bdf8`                   | Bonded water (H₂O) in the Atomic Lab             |

### Global rules (`assets/css/custom.css`)

Two UI blocks are hidden site-wide and must stay that way:

| Selector                                                     | Purpose                        |
| ------------------------------------------------------------ | ------------------------------ |
| `section.flex.flex-row.flex-wrap.justify-center.pt-4.text-xl` | Social/share icon button bar  |
| `.powered-by.text-center.text-sm.opacity-80.py-1`            | "Powered by HugoBlox" footer  |

### Main post rules

1. Start from a recent post — copy the folder and front matter pattern, then change `title`, `date`,
   `summary`, `authors`, `categories` and `tags`.
2. Reuse the shortcodes below for images, PDFs, certificates and stats. Do **not** paste inline
   `<style>`/`<script>` blocks into Markdown unless a genuinely new shortcode is needed.
3. Prefer `gallery-pro` for multiple photos; keep at most one standalone image per paragraph.
4. Keep `summary` to one short sentence — cards and the Pagefind search index read it.
5. A page is **successful** when `hugo server` renders it without warnings and it looks correct in
   both light and dark mode.

## Shortcode reference

All custom shortcodes live in `layouts/shortcodes/` and are invoked from Markdown with
`{{< name key="value" ... >}}`. Parameter values are quoted strings. Shortcodes are the only place
where bespoke CSS/JS is allowed to live.

| Shortcode         | File                    | Parameters                                             |
| ----------------- | ----------------------- | ------------------------------------------------------ |
| `certificate`     | `certificate.html`      | `title`, `org`, `date`, `icon`, `type`, `logo`, `link`, `id`, `button_text` |
| `gallery-pro`     | `gallery-pro.html`      | `title`, `images`                                      |
| `github_stats`    | `github_stats.html`     | — (none)                                               |
| `pdf-viewer`      | `pdf-viewer.html`       | `url`                                                  |
| `awg-pro-checker` | `awg-pro-checker.html`  | — (none)                                               |
| `the-atomic-lab`  | `the-atomic-lab.html`   | — (none)                                               |
| `project-timeline`| `project-timeline.html` | — (none)                                               |

### `{{< certificate >}}` — certificate / membership timeline item

Renders a timeline card: pulsing dot, logo, title, org, date, optional ID badge and a `Verify`
button. Use `type="education"` for the green variant; the default uses the theme primary
(`--color-primary-500` / `--color-primary-600`).

| Parameter     | Meaning                                                         |
| ------------- | --------------------------------------------------------------- |
| `title`       | Certificate or membership name                                  |
| `org`         | Issuing organization                                            |
| `date`        | Date / period shown in the meta row                             |
| `icon`        | FontAwesome icon name (default `fa-certificate`)                |
| `type`        | `education` → green dot & pulse (default: blue)                 |
| `logo`        | URL of the issuer logo (renders in a 45×45 px box)              |
| `link`        | Verification / profile URL (opens in a new tab)                 |
| `id`          | Credential ID shown as a badge; use `id="#"` to hide the badge  |
| `button_text` | Button label (default `Verify ↗`)                               |

```md
{{< certificate
  title="Wi-Fi Fundamentals"
  org="Nordic Semiconductor"
  date="Mar 2025"
  icon="fa-id-card"
  id="7019A867..."
  logo="https://.../logo.png"
  link="https://academy.nordicsemi.com/check-certificate/..."
  button_text="Verify ↗"
>}}
```

### `{{< gallery-pro >}}` — responsive photo gallery (Fancybox 5)

Responsive grid (1–4 columns, adapts to viewport). Clicking an image opens a Fancybox v5 lightbox
(zoom, pan, fullscreen, slideshow) loaded from CDN.

| Parameter | Meaning                                                          |
| --------- | ---------------------------------------------------------------- |
| `title`   | Caption bar label (default `Technical Documentation Assets`)     |
| `images`  | Comma-separated image paths, relative to the current page bundle |

```md
{{< gallery-pro title="BPU12 CONGRESS VISUALS" images="pic1.jpg, pic2.jpg, pic3.jpg" >}}
```

Rule: separate paths with commas only — no space after the comma. Keep the images in the same
folder as the post.

### `{{< github_stats >}}` — GitHub terminal widget

Pulls the `Creciunel` user and `NCMST` org stats (public repos, followers) plus the latest public
commit from the unauthenticated GitHub REST API and prints them with a typewriter effect and a live
clock, in a terminal-looking card. No parameters.

- The GitHub API rate limit may produce `Rate Limit Exceeded` — expected, nothing to fix.
- The user/org names are hard-coded in the shortcode; change them there if the accounts change.

### `{{< pdf-viewer >}}` — embedded PDF document

Embeds a PDF in a bordered iframe, 100% × 600px.

| Parameter | Meaning                                                             |
| --------- | ------------------------------------------------------------------- |
| `url`     | Document path. Place PDFs in `static/uploads/` and pass `/uploads/file.pdf` |

```md
{{< pdf-viewer url="/uploads/DYC_Joint_Meeting_PA4_PA7.pdf" >}}
```

### `{{< awg-pro-checker >}}` — AWG wire gauge / voltage-drop calculator

Interactive engineering tool: choose system type (DC or AC), voltage, current and AWG gauge. It
computes voltage drop and power loss per meter and shows one of `AC_SYSTEM_SAFE`, `WARNING` (> 3%
drop), `CAUTION`, `DANGER` or `CRITICAL`, color-coded per the semantic palette. No parameters.
It is used in the power-safety course page.

### `{{< the-atomic-lab >}}` — chemistry sandbox (canvas simulation)

Interactive molecular-dynamics simulation of H, O and Zn atoms. Buttons inject atoms, a temperature
slider drives the animation, and bonds form/break according to chemistry rules.

| Chemistry rule                 | Threshold          |
| ------------------------------ | ------------------ |
| H₂O bonds form below           | 100 °C             |
| H₂O bonds break above          | 300 °C             |
| ZnO forms only between         | 400 °C and 1800 °C |
| ZnO bonds break above          | 1800 °C            |

No parameters. Renders on a responsive 800×500 `<canvas>` with `requestAnimationFrame`.
It is used on the temperature-controller project page.
