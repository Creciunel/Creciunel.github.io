# Deep Site, Design & Content Audit Report

**Target:** `https://creciunel.github.io/` and local repository (`/home/crc/Workspace/Creciunel.github.io`)  
**Audit Date:** 2026-12-03  
**Legend:** 🔴 High priority · 🟠 Medium priority · 🟡 Low priority

> [!NOTE]
> At audit time, `https://creciunel.github.io/` (`last-modified: Thu, 03 Dec 2026 15:02:48 GMT`) is still serving the pre-cleanup build prior to local commit `9e83eee` (which moved the site to the repository root, migrated `publication_types`, removed `slides/example`, and updated `.github/workflows/hugo.yaml`). All issues below reflect verified findings on the live site and/or the current local repository.

---

## 1. Live Site, Deployment & SEO Hygiene

### 1.1 🔴 Live site out of sync with local repository
- `https://creciunel.github.io/` has not yet been pushed from local `hugo` (still serving the pre-cleanup build with `/slides/example/` and `/courses/` in `sitemap.xml`, `pub_1`/`pub_2` warnings, stale `og:updated_time`, and 9 inline `@import` FontAwesome blocks on `/experience/`).

### 1.2 ✅ FIXED locally — Homepage `og:updated_time` & meta description
- Updated `content/_index.md` `date:` from `2022-10-24` to `2026-12-03` so `og:updated_time` reflects current content.
- Updated `config/_default/params.yaml` (`identity.description`) to `"Software and Hardware Developer specializing in embedded systems, semiconductor materials, and nanotechnology."`.

### 1.3 ✅ FIXED locally — Experimental `courses` section removed
- Deleted `content/courses/` and removed the commented-out `Courses` entry from `config/_default/menus.yaml` (and `courses/` from `README.md`), removing it from the build, `sitemap.xml`, and Pagefind.
- Note: `layouts/shortcodes/awg-pro-checker.html` now has zero call sites and can be removed or archived if no longer needed.

---

## 2. Design, Layout, CSS & Accessibility

### 2.1 🔴 Broken heading hierarchy (`h1` missing or duplicated)
- `/experience/` and `/projects/` render **zero `<h1>` elements** (`h1Count: 0`), because HugoBlox collection/markdown blocks render section titles as `<div class="mb-6 text-3xl font-bold ...">`.
- The homepage jumps from `<h1>Cătălin Creciunel</h1>` → `<h2>Professional Summary</h2>` → `<h3>Education</h3>` → `<h3>` cards inside `<div>`-titled sections (`Featured Publications`, `Recent Publications`, `Recent & Upcoming Talks`, `Recent News`).

### 2.2 🔴 Duplicate `id="section-markdown"` on `/experience/`
- `content/experience.md` defines three `block: markdown` sections (`Memberships & Volunteering`, `GitHub Ecosystem`, `Certifications`) without explicit `id:` keys, emitting **three identical `id="section-markdown"` attributes** on `/experience/`.

### 2.3 🟠 Homepage publication duplication & distorted card thumbnails
- `content/_index.md`: `Recent Publications` (`exclude_featured: false`, lines 64–73) repeats all 6 featured publications directly below the `Featured Publications` grid.
- HugoBlox `card` view (`Recent News`, `Recent & Upcoming Talks`, `Projects`) applies `object-fill` inside `aspect-[16/9]` containers on `featured.*` images, stretching non-16:9 photos.

### 2.4 🟠 Missing `alt` text on featured images & generic gallery `alt`s
- **28 rendered pages** emit `alt=""` on their `.featured-image` `<img>` because front matter provides `image.caption` without `image.alt_text`.
- `layouts/shortcodes/gallery-pro.html` (line 14) hardcodes `alt="Technical Visual"` on every gallery thumbnail instead of accepting per-image captions/alts.

### 2.5 🟠 `gallery-pro.html` loads Fancybox CDN assets repeatedly per instance
- Every `{{< gallery-pro >}}` call injects `<link rel="stylesheet" ... fancybox.css>`, `<script src="...fancybox.umd.js">`, and an inline `Fancybox.bind(...)` call.
- Pages with multiple galleries load Fancybox redundantly (`projects/temperature-controller/` invokes it 4×, resulting in 23 `<script>` tags; `projects/qcm/` invokes it 3×, resulting in 22 `<script>` tags).
- Images in `gallery-pro` lack explicit `width`/`height` attributes, risking Cumulative Layout Shift (CLS).

### 2.6 🟠 Shortcode implementation & accessibility defects
- **`layouts/shortcodes/certificate.html`**:
  - Line 6 uses `target="_blank"` without `rel="noopener noreferrer"` (9 instances on `/experience/`).
  - Emits `<style>` once per `markdown` block (2× on `/experience/`) instead of living in `assets/css/`.
- **`layouts/shortcodes/github_stats.html`**:
  - Hardcodes DOM IDs (`t-repos`, `t-follow`, `n-repos`, `gh-log`, `spinner`, `local-time`), breaking if used more than once on a page.
  - Uses `innerHTML +=` for typewriter output, leaves `setInterval` timers running without cleanup, formats clock with hardcoded `'de-DE'` locale, contains Romanian comments, and calls unauthenticated GitHub REST endpoints (`60 req/hr` per IP limit).
- **`layouts/shortcodes/awg-pro-checker.html`**:
  - Uses hardcoded DOM IDs (single-instance only); `parseFloat(vIn.value) || 1` silently treats `0` V as `1` V; DC branch does not check `ampLimit` (ampacity) like AC does; mixes Tailwind classes with inline `msg.style.*`; contains Romanian comments.
- **`layouts/shortcodes/the-atomic-lab.html`**:
  - Fixed `width="800" height="500"` `<canvas>` lacks `devicePixelRatio` scaling (blurry on HiDPI displays).
  - `requestAnimationFrame` loop runs indefinitely even with 0 atoms or when scrolled offscreen.
  - Bonded ZnO atoms use `color = "#e2e8f0"` with `#ffffff` atom text (`Zn`), yielding very low text contrast; contains Romanian comments.
- **`layouts/shortcodes/pdf-viewer.html`**:
  - Uses fixed `height: 600px` inline styling (poor on narrow mobile viewports) and omits `title="..."` on `<iframe>` (accessibility). Modern mobile browsers ignore `<p>` fallback inside `<iframe>` when inline PDFs aren't supported.
- **`layouts/shortcodes/project-timeline.html`**:
  - Mobile `.tl-nav` (`min-width: 720px` in `overflow-x: auto`) lacks a visual scroll cue on small viewports.
  - `project-timeline` is undocumented in `README.md`'s shortcode reference table.

### 2.7 🟡 Global CSS & head hook hygiene
- `assets/css/custom.css`:
  - `section.flex.flex-row.flex-wrap.justify-center.pt-4.text-xl { display: none !important; }` relies on brittle Tailwind utility classes.
  - `.powered-by.text-center.text-sm.opacity-80.py-1 { display: none !important; }` hides HugoBlox attribution via CSS while `config/_default/params.yaml` sets `pro.hide_attribution: false`.
- `layouts/_partials/hooks/head-end/github-button.html`: Loads `https://buttons.github.io/buttons.js` on every page site-wide even though the GitHub star button block in `content/_index.md` is commented out.

---

## 3. Configuration & Author Data

### 3.1 🟠 `config/_default/params.yaml` inconsistencies
- `header.language_switcher: true` (line 93) and `footer.language_switcher: true` (line 107) are enabled despite only English (`en`) existing in `config/_default/languages.yaml`.
- Contradictory math configuration: `content.math.enable: false` (line 159) vs `features.math.enable: true` (line 298).
- `header.theme_picker: true` (line 92) allows switching theme packs (e.g., `coffee`), while shortcodes (`github_stats`, `awg-pro-checker`, `gallery-pro`, `the-atomic-lab`) hardcode `slate`/`blue`/`purple` colors that ignore theme packs.
- `footer.text` (line 109) uses inline `style="color: #db61a2;"` (off-palette pink).

### 3.2 🟡 `data/authors/me.yaml` minor inconsistencies
- `skills` (line 109): `c++` is lowercase instead of `C++`.
- `experience` dates overlap: `ICG Engineering` (`2021-01-01`–`2023-12-31`) overlaps with `Schölly Fiberoptic GmbH` (`2023-01-01`–`2024-12-31`).
- `links` (line 47): uses lowercase `https://github.com/sponsors/creciunel` whereas `params.yaml` uses `Creciunel`.

### 3.3 🟠 Fragile external logos & dead card link on `content/experience.md`
- 6 of 9 logos use `encrypted-tbn0.gstatic.com` Google Image thumbnail URLs, and 1 (`Iomico`) uses a signed LinkedIn CDN URL (`media.licdn.com/...&t=...`) that can expire or return `403`. These should be downloaded locally into `assets/media/` or `static/`.
- `AROBS Group` certificate (lines 116–123) sets `link="#"` and `id="#"`, opening `/experience/#` in a new tab on click.
- `Introduction to Embedded Linux` (line 128) has a trailing space in `date="Feb 2024 "`.

---

## 4. Content, Links & Media Assets

### 4.1 🔴 Rendered Markdown syntax errors (visible on pages)
- **Stray `}` printed after figures** (`{{< figure ... >}}}` with 3 closing braces):
  - `content/blog/UTM-Satellite/index.md` (line 66)
  - `content/publications/bpu12-congress/index.md` (line 61)
  - `content/publications/macroyouth-2025-poster/index.md` (line 68)
- **Broken GitHub alert syntax**: `content/blog/UTM-Satellite/index.md` (line 85) omits the `> ` blockquote prefix (`[!NOTE] The paper...`), rendering literal `[!NOTE]` in plain text.
- **Run-on emoji metadata lines** (missing Markdown line breaks):
  - `content/blog/sergiu-radautan-2023/index.md` (line 43)
  - `content/blog/CROSSCOMP-Webinars/index.md` (line 49)
  - `content/publications/pm8-conference/index.md` (line 33)

### 4.2 🔴 Broken, dead, mismatched & insecure links
- **Timed-out external URL**: `content/events/pharma-water-conference-2026/index.md` (lines 4, 22) → `https://waterquality.danube-region.eu/...` timed out during link verification.
- **Springer chapter DOI mismatch**: `content/publications/development-smart-platform-medical-inventory/index.md` declares `doi: 10.1007/978-3-032-06497-4_65` (line 51) while `url_custom` (line 71) links to `.../chapter/10.1007/978-3-032-06497-4_60`, and `content/slides/icnbme-2025-slides/index.md` hotlinks `_60` images from `media.springernature.com`.
- **Self-referential project links**: `content/projects/qcm/index.md` (line 19), `content/projects/advanced-functional-materials/index.md` (line 19), and `content/projects/photocatalytic-nanomaterials/index.md` (line 18) point their primary button URL to their own page on `creciunel.github.io`.
- **Dead `url: "#"` buttons**: `content/publications/macroyouth-2025-poster/index.md` (line 45) and `content/publications/electrospinning-setup-ecco/index.md` (line 41).
- **Plain `http://` links**: `content/publications/pm8-conference/index.md` (lines 26, 61) link to `http://www.physics.pub.ro/...` instead of `https://`.
- **Unprotected `target="_blank"`**: `content/projects/qcm/index.md` (line 82) and `content/projects/photocatalytic-nanomaterials/index.md` (lines 57, 59) omit `rel="noopener noreferrer"`.

### 4.3 🟠 Content copy, typos & metadata inconsistencies
- **Leftover HugoBlox demo bio**: `content/_index.md` (line 47) reads `"I apply a range of qualitative and quantitative methods to comprehensively investigate the role of science and technology in the economy."`
- **Typos & naming**:
  - `content/blog/1health-biotech-bootcamp/index.md` (lines 2, 37): `1HeaIth` (capital `I` instead of `l` in `1Health`).
  - `content/blog/UTM-Satellite/index.md` (line 51): surname misspelled `Cătălin Crăciunel`.
  - `content/blog/stein-techday-2026/index.md`: missing `summary`; front matter uses typo key `adress:` instead of `address:`.
  - `content/slides/icnbme-2025-slides/index.md`: missing `summary`; uses `authors: ["Cătălin Creciunel"]` instead of `me`.
  - `content/events/isydma10/index.md` (line 66): exposes institutional email `catalin.creciunel@cnstm.utm.md` in plain Markdown.
- **Unsplash placeholder captions**: `content/publications/development-smart-platform-medical-inventory/index.md` (line 63) and `content/publications/gpib-laboratory-instruments/index.md` (line 63) retain `'Image credit: [**Unsplash**](https://unsplash.com/photos/pLCdAaMFLTE)'` alongside custom non-Unsplash featured images.
- **Truncated abstracts**: `birds-rpm-radiation-sensor`, `gpib-laboratory-instruments`, and `development-smart-platform-medical-inventory` end `abstract:` with literal `...` / `…`.
- **`publication_types` & `cite.bib` inconsistencies**:
  - `birds-rpm-radiation-sensor` and `smd-tester-uart` are UTM conference proceedings papers (`Conf-TehStiint-UTM-StudMastDoct-2025`) tagged `article-journal` while all other UTM conference papers are `paper-conference`.
  - `content/publications/pm8-conference/cite.bib` lists `year={2025}` while `index.md` has `date: 2024-11-14`.
- **Missing `featured.*` preview images** on 8 publication bundles: `birds-rpm-radiation-sensor`, `electrospinning-device`, `icpams_birds-rpm-radiation-sensor`, `keithley-2400-platform`, `smd-tester-uart`, `sns-sns2-nanostructures`, `zinc-oxide-electrochemical-etching`, `zinc-thermal-treatment-control`.

### 4.4 🟠 Raw HTML, shortcode rule drift & cross-bundle paths
- Raw `<iframe>` / `<video>` / `<div>` wrappers remain in `blog/UTM-Satellite/index.md`, `events/isydma10/index.md`, `publications/development-smart-platform-medical-inventory/index.md`, `projects/photocatalytic-nanomaterials/index.md`, and `projects/advanced-functional-materials/index.md`.
- `gallery-pro` `images="..."` uses spaces after commas in 13 content files, a leading space in `events/isydma10/index.md` (line 54), and a trailing space in `events/2026-05-05-eusdr-joint-sg-meeting/index.md` (line 80).
- `content/projects/qcm/index.md` (line 84) references `../../blog/1health-biotech-bootcamp/Diploms2.jpg` across bundles instead of keeping bundle assets self-contained.
- Case mismatches between Markdown/front matter and filenames on disk (Linux case-sensitive):
  - `content/publications/bpu12-congress/index.md` (lines 18, 61) uses `poster_v2.jpg` while disk file is `Poster_v2.jpg`.
  - `content/publications/pm8-conference/index.md` (line 30) uses `pm8_poster.pdf` while disk file is `PM8_Poster.pdf`.

### 4.5 🟠 Unreferenced, duplicate & oversized media assets
- **Unreferenced files in `content/` bundles (~9.3 MB dead weight)**:
  - `content/projects/qcm/test.mp4` (6.02 MB), `crystal-oscillator-component.jpg` (1.20 MB), `Layout.pdf` (27 KB)
  - `content/projects/advanced-functional-materials/Poster1.jpg` (1.45 MB), `Poster.jpg` (79 KB), `Methodes.jpg` (20 KB)
  - `content/publications/bpu12-congress/logo_eli-np.jpg` (21 KB)
  - `content/events/icnbme-2025/feature_d.jpg` (149 KB)
  - `content/events/isydma10/A_Zourif.jpg` (130 KB), `Creciunel_Picture.jpg` (79 KB)
  - `content/projects/temperature-controller/screenshot-2026-06-11.png` (104 KB) and `Product_Detail.md` (unrendered Markdown file)
- **Duplicate PDFs** in both `static/uploads/` and page bundles:
  - `static/uploads/DYC_Joint_Meeting_PA4_PA7.pdf` (756 KB) duplicates `content/events/2026-05-05-eusdr-joint-sg-meeting/joint-steering-group-meeting-pa4-pa7.pdf` (756 KB).
  - `static/uploads/Program-ISyDMA10.pdf` (756 KB) duplicates `content/events/isydma10/Program-ISyDMA10.pdf` (756 KB).
- **Oversized unoptimized assets (~86 MB total `content/`)**:
  - `content/events/isydma10/Poster_presentation.mp4` (19.95 MB)
  - `content/publications/electrospinning-setup-ecco/ECOO_0674.jpg` (5.49 MB), `ECOO_0603.jpg` (2.95 MB)
  - `content/blog/stein-techday-2026/techday1.jpg` (2.93 MB)
  - `content/blog/CROSSCOMP-Webinars/Certificat.jpg` (2.12 MB)
  - `content/publications/pm9-conference/P.5.Creciunel.pdf` (1.89 MB)
  - `content/publications/development-smart-platform-medical-inventory/featured.png` (1.74 MB)
  - `content/projects/qcm/first-prototype-testing.jpg` (1.68 MB)
  - `content/projects/advanced-functional-materials/macroy2025-thumb.png` (1.42 MB) & `content/publications/macroyouth-2025-poster/macroy2025-thumb.png` (1.42 MB)
- **80+ non-kebab-case paths** remain in `content/` (uppercase folders like `blog/UTM-Satellite`, `blog/BrAIn`, `blog/CROSSCOMP-Webinars`, underscores like `icpams_birds-rpm-radiation-sensor`, and spaces in filenames like `blog/programmable-electronics-workshop/2 starting .jpg`).
