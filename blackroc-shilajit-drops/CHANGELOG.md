# Changelog — `drops-page-v2.html`

Refactored from `blackroc-shilajit-drops/index.html` (~130 KB) into a lean, compliant, conversion-focused single-file page (**< 35 KB**).

## Removed
- **Duplicate / bloated sections:** Deleted the *Why Choose BlackRoc* banner, *What's Inside* orbit, *Numbers/Stats* block, duplicate donut gauges, *Myths vs Facts* grid + icon row, *Tests Everything* banner, duplicate factory blocks, and crossed marquee ribbons.
- **Fabricated / risky content:** Removed all invented review names, star breakdown percentages, and unprovable claims (*"zero fillers"*, *"no sugary syrup"*, *"unknown brokers"*).
- **Dead code:** Removed unused tab classes (`.md-etab`, `.md-proof-strip`, `.md-founder`, `.dark-tabs-box`) and redundant CSS.

## Merged
- **Lab Reports (Section 5):** Combined *Tests Everything*, *Purity Proven*, spec card, and gauges into one dark lab proof section with Eurofins + PCSIR logos and a focus-trapped zoom lightbox.
- **Inside Our Factory (Section 9):** Consolidated 3 duplicate factory media blocks into one block with 1 viewport-aware video (`preload="none"`) + 3 real upright factory photos.

## Added / Upgraded
- **Real data only:** Added exact verbatim drops reviews (*Mohsin Amin* & *hikmat Shah*), Trustpilot link, 8 verified certification pills (including American lab report & GMP by Intercept), `info@blackrocherbals.com`, and policy links.
- **WCAG AA contrast:** Added `--gold-text-dark: #7d5d0a` for gold text/links on white and cream backgrounds (`>= 4.5:1`), reserving bright gold for dark backgrounds and button fills.
- **Mobile-first Hero:** Swipeable CSS scroll-snap gallery + compact bundle cards so Add to Cart sits high in `390×844` viewports, tap targets `>= 44px`.
- **Accessibility:** `role="radiogroup"`/`radio` with arrow-key support, `aria-expanded`/`aria-controls` accordions, focus-trapped lightbox with `Esc` close, visible `:focus-visible` outlines, `lang="en-GB"`.
- **SEO / Analytics / Performance:** `<meta description>`, OG/Twitter tags, canonical, JSON-LD `Product` schema (without `aggregateRating` until confirmed), non-blocking `fbq` + `gtag`/`dataLayer` `AddToCart` hooks, `loading="lazy"` + `decoding="async"` + explicit dimensions, and lazy click-to-play `youtube-nocookie` video embeds.
- **Guardrail:** Added `npm run check` (`check-todos.js`) that exits non-zero while any `[[TODO` placeholder remains.
