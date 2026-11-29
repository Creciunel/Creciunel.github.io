# Design & Content Conformance Report — `academic-cv`

Scope: full audit of `academic-cv/`, with focus on `layouts/` (shortcodes + partials) and all
content in `content/`. Findings are checked against the design rules documented in `README.md`
(global color code, light/dark variants, "main post rules", shortcode-only CSS/JS rule, kebab-case
bundles, summary length, correct gallery/shortcode usage).

All issues below have been **fixed and verified by a clean production build** (`hugo --gc --minify`,
Hugo 0.160.0, 334 pages, 0 errors, 0 deprecation warnings).

Legend: 🔴 high / 🟠 medium / 🟡 low priority.

## A. `layouts/` audit — colors & style drift

### A1. ✅ FIXED — `certificate.html` accent now uses the theme primary
All hard-coded `#3182ce` values were replaced with `var(--color-primary-500)` (timeline dot, vertical
line, icons, card hover border/tint) and `var(--color-primary-600)` (verify-button text, border and
hover fill, for AA contrast with white text). Translucent overlays use
`color-mix(in srgb, var(--color-primary-500) <pct>, transparent)` and the pulse end is `transparent`.
`README.md` palette docs updated accordingly (`#3b82f6` default-pack primary).

### A2. ✅ FIXED — `certificate.html` dark mode
- `cert-logo-box` now uses `var(--color-white, #ffffff)` / `var(--color-slate-100)` in light mode and
  `var(--color-slate-900)` / `var(--color-slate-700)` in dark mode.
- The redundant `@import url('...fontawesome.../all.css')` was removed (FontAwesome is already
  shipped by the theme). Romanian comments were translated to English.

### A3. ✅ FIXED — `pdf-viewer.html`
Container border/background now use `var(--color-slate-200)` / `var(--color-white, #ffffff)`, with a
`.dark .pdf-container` override (`var(--color-slate-700)` / `var(--color-slate-900)`).

### A4. ✅ FIXED — `the-atomic-lab.html` bond color
Bond stroke now checks `isDark()` (`document.documentElement.classList.contains('dark')`) and draws
white bonds in dark mode, slate in light mode.

### A5. ✅ FIXED — parameterized IDs
`the-atomic-lab` IDs are now scoped per instance via `{{ .Ordinal }}` (`atomic-canvas-<ordinal>`,
etc.), and button handlers validate the instance ID before dispatching.

### A6. 🟢 Compliant shortcodes
- `gallery-pro.html` and `github_stats.html` stick to the documented slate + blue/purple/green
  palette and provide both `bg-*` and `dark:bg-*` variants.
- `awg-pro-checker.html` color logic (red-600/orange-500/yellow-400/green/red-700) matches the
  semantic status palette.

## B. `content/` audit — post text & design non-conformance

### B1. ✅ FIXED — duplicated `<style>` blocks removed
All four project pages (`temperature-controller`, `qcm`, `photocatalytic-nanomaterials`,
`advanced-functional-materials`) no longer contain inline `<style>` blocks. A new
`layouts/shortcodes/project-timeline.html` shortcode provides the shared timeline CSS using theme
tokens (`var(--color-primary-500)`, `var(--color-slate-*)`, `color-mix`), with dark-mode variants,
and replaces the off-palette rainbow hex (`#f59e0b`, `#8b5cf6`, `#10b981`, `#ec4899`, etc.).

### B2. ✅ FIXED — dead TOC-hide selectors removed
The Bootstrap-era `.docs-toc` / `.page-sidebar` hack was removed along with the `<style>` blocks;
page-level `toc: false` front matter is already set on project pages.

### B3. ✅ FIXED — galleries now use `gallery-pro`
All `data-fancybox` / `.grid-gallery` blocks were replaced with `{{< gallery-pro images="…" >}}`.

### B4. ✅ FIXED — inline `style="…"` removed from Markdown body
Flex wrappers removed from `UTM-Satellite`, `bpu12-congress`, `macroyouth-2025-poster`; the black
`#000` video container in `isydma10` was replaced with a plain `<video>` element.

### B5. ✅ FIXED — summaries shortened
`gpib-laboratory-instruments` (~436 → ~170), `qcm` (~204 → ~100), `BrAIn` (~187 → ~110),
`sergiu-radautan-2023` (~180 → ~100), `UTM-Satellite` (~158 → ~100),
`icpams_birds-rpm-radiation-sensor` (~157 → ~110). All now ≤ 160 chars.

### B6. ✅ FIXED — folder/file naming
- `content/publications/Development of a Smart Platform for Managing Medical Inventory/` →
  `content/publications/development-smart-platform-medical-inventory/`
- Assets with spaces renamed to kebab-case (`csv-page.png`, `main-windows.png`,
  `first-prototype-testing.jpg`, `oscilloscope-signal.jpg`, `3d-viewer.gif`,
  `crystal-oscillator-component.jpg`, `macroy2025-thumb.png`, `invitation-agenda-pa4-pa7.pdf`,
  `joint-steering-group-meeting-pa4-pa7.pdf`, `brain-final-event-agenda.pdf`,
  `agenda-pa8-sme-innovation.pdf`, `screenshot-2026-06-11.png`), and all `index.md` references
  updated.

### B7. ✅ FIXED — archived webpage removed
`content/blog/BrAIn/Experience _ Cătălin Creciunel.html` and the `…_files/` folder (16 files:
minified JS, CSS, MS Clarity scripts, image dump) deleted. Output now has no stale junk.

### B8. ✅ FIXED — dangling `projects:` links removed
`advanced-electrochemical-characterization`, `photoelectrochemical-characterization`,
`utm-satellite-mission` and `intelligent-radiation-sensor` slugs (which had no matching project
folder) removed from 5 publication front-matter files. `pm8-conference` (`temperature-controller`)
and `sns-sns2-nanostructures` (`photocatalytic-nanomaterials`) retained (valid links).

### B9. ✅ FIXED — author slug
`icpams_birds-rpm-radiation-sensor` author `- "admin"` → `- "me"`.

### B10. ✅ FIXED — missing `cite.bib` added
Stub `cite.bib` added for `bpu12-congress`, `macroyouth-2025-poster` and `pm8-conference`
(using the existing author/year metadata from front matter).

### B11. ✅ FIXED — typos
- `bpu12-congress`: stray trailing `S` removed; "research facility" → "research facilities".
- `icpams_birds-rpm-radiation-sensor`: removed Romanian comment.

## C. Build hygiene

### C1. ✅ FIXED — deprecation warning resolved
`config/_default/hugo.yaml`: `cascade._target:` → `cascade.target:`. The
`hugo --gc --minify` build now reports no warnings (previously 1 `WARN deprecated`).
