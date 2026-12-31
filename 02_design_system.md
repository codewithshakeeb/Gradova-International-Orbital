# Gradova International — Design System, Animations & Responsive Rules

## 1. Visual Direction (Strict Anti-AI-Slop Mandate)
Gradova International must look like an established, luxury-grade international education advisory—**never** like a generic AI-generated template.
- **BANNED visual tropes:** Neon purple/cyan gradients, floating glowing orbs, heavy glassmorphism blobs, pure `#000000` black backgrounds or text, generic 3D robot/rocket illustrations, emoji spam inside headings, and cramped 2-line desktop navbars.
- **REQUIRED aesthetic:** Crisp architectural grid alignment, generous editorial whitespace, sharp `1px` Mist Borders (`#E2E8F0`), subtle layered elevation, authentic European university / student photography, and strict adherence to the **60-30-10 color balance**.

## 2. Locked Color System (`css/tokens.css`)

| Role | Color Name | Hex Code | Exact Usage Rule |
| :--- | :--- | :--- | :--- |
| **Structure / Primary** | Midnight Navy | `#062849` | Header/Navbar (or scrolled state), Hero overlay, Footer, `h1–h4` Headings, bold text on Gold buttons |
| **Primary Action (10%)** | Education Gold | `#D49B27` | Primary CTA buttons (`Apply Now`, `Book Free Counseling`), active icons, subtle gold divider accents |
| **Action Hover** | Light Gold | `#E8B94A` | Hover state for Gold buttons, subtle active highlights |
| **Secondary Accent** | Globe Steel Blue | `#7E9EB8` | Country tags, secondary icons, subtle card accents, timeline progress lines |
| **Body / Deep Neutral** | Charcoal Slate | `#2A3441` | Body paragraphs, form inputs, navigation links on light BG. **Never use pure `#000000` black** (if deeper contrast is needed, use Deep Charcoal `#1A222D`) |
| **Metadata** | Muted Slate | `#5C6773` | Captions, dates, helper text, read-time metadata, form placeholders |
| **Main Canvas (60%)** | Off-White Porcelain | `#F8FAFC` | Main page background paired with Pure White (`#FFFFFF`) elevated cards for crisp depth |
| **Alternate Sections** | Champagne Tint | `#FBF8F1` | Alternate bands (Testimonials, Scholarships, FAQs, Fee Transparency) |
| **Borders & Hairlines** | Mist Border | `#E2E8F0` | Clean `1px` borders for cards, tables, form inputs, and section dividers |
| **Trust & Success** | Emerald Trust | `#1E7F5C` | Visa Approved badges, scholarship status pills, WhatsApp CTA accents, form success states |

### Non-Negotiable Color Rules
1. **60-30-10 Balance:** ~60% light neutral surfaces (`#F8FAFC`, `#FFFFFF`, `#FBF8F1`), ~30% Navy & Charcoal structural hierarchy (`#062849`, `#2A3441`), and ~10% Education Gold (`#D49B27`) reserved strictly for primary actions and key focal accents.
2. **Gold Button Contrast Rule:** Every Education Gold (`#D49B27`) button MUST use **Midnight Navy (`#062849`) bold text (`font-weight: 700`)**—never white text on gold. Hover transitions smoothly to Light Gold (`#E8B94A`) with a subtle `translateY(-2px)` lift.
3. **Zero Pure Black:** Never declare `#000`, `#000000`, or `black` anywhere in CSS. Always use `#2A3441` (Charcoal Slate), `#1A222D` (Deep Charcoal), or `#062849` (Midnight Navy).

## 3. Locked Typography System

Load via Google Fonts `<link>` with `display=swap`:
- **Headings, Navigation, Buttons & KPI Numerals:** `Manrope` (Weights: `600`, `700`, `800`)
- **Body Copy, Long Guides, Visa Checklists & Comparison Tables:** `Source Sans 3` (Weights: `400`, `500`, `600`, `700`)

### Fluid Type Scale (`clamp()`)
- `H1 (Hero)`: `clamp(2.25rem, 4.2vw, 3.5rem)` | `line-height: 1.12` | `letter-spacing: -0.025em` | `Manrope 800`
- `H2 (Section Titles)`: `clamp(1.75rem, 2.8vw, 2.5rem)` | `line-height: 1.18` | `letter-spacing: -0.02em` | `Manrope 700`
- `H3 (Card / Subsection Titles)`: `clamp(1.2rem, 1.5vw, 1.4rem)` | `line-height: 1.3` | `Manrope 700`
- `Body Default`: `1.0625rem` (`17px`) | `line-height: 1.65` | `Source Sans 3 400` | `max-width: 68ch` on prose blocks
- `Small / Metadata / Table Headers`: `0.875rem` (`14px`) | `line-height: 1.5` | `Source Sans 3 600` (strict `>= 12px` minimum everywhere)

## 4. Scroll Animation System (`css/animations.css` + `js/animations.js`)

Deliver a smooth, tactile, luxury editorial feel—never jarring bounces or delayed blank screens.
- **Engine:** Native `IntersectionObserver` (`threshold: 0.12`, `rootMargin: "0px 0px -48px 0px"`), triggering once (`unobserve` after reveal).
- **Reveal Primitives:**
  - `.reveal-up`: `opacity: 0; transform: translateY(24px)` → `opacity: 1; transform: translateY(0)` (`650ms cubic-bezier(0.22, 1, 0.36, 1)`).
  - `.reveal-fade`: Pure opacity cross-fade (`600ms ease-out`) for tables, banners, and wide imagery.
  - `.stagger-grid`: Automatically applies `80ms` incremental `transition-delay` (`0ms, 80ms, 160ms, 240ms`) across sibling cards in destination, service, and guide grids.
- **Timeline Progress Draw:** On `process.html` and the homepage 7-step journey, the Globe Steel Blue (`#7E9EB8`) / Gold (`#D49B27`) connecting progress line animates smoothly as the section enters the viewport.
- **Sticky Navbar Transition:** Header elevates cleanly after `36px` scroll with refined shadow and crisp border separation.
- **KPI Number Count-Up:** Official 2027 figures and proof counters gently animate on first scroll into view.
- **Accessibility Safeguard:** Wrap all motion in `@media (prefers-reduced-motion: reduce)` so users who prefer reduced motion see all elements immediately at `opacity: 1` with zero transform lag. Also ensure content remains visible if JS is slow or disabled.

## 5. Four-Breakpoint Responsive Grid Rules

Every single page MUST be verified across all four device classes with **zero horizontal overflow (`overflow-x: clip`)**:

| Breakpoint | Width Range | Container & Layout Rules |
| :--- | :--- | :--- |
| **Mobile** | `320px – 767px` | `16px–20px` side padding; single-column stacked grids; hamburger trigger opening full-height Midnight Navy slide-out drawer; `48px` minimum tap targets; horizontally scrollable `.table-wrap` for comparison tables; clean bottom-right floating WhatsApp FAB (no overlapping badges). |
| **Tablet** | `768px – 1023px` | `32px` side padding; 2-column grids for destinations/services/guides; clean drawer or compact tablet header (zero wrapped links); balanced stacked hero + form layout. |
| **Desktop** | `1024px – 1439px` | `max-width: 1200px` centered container; **single-line header with max 6 top-level links** (`white-space: nowrap` — zero 2-line wrapping); 2-col split heroes; 3-col destination & service cards with equal flex heights (`display: flex; flex-direction: column;` + `margin-top: auto` on card CTAs). |
| **Wide Screen** | `1440px – 2560px+` | `max-width: 1360px` centered container (`margin-inline: auto`) so typography, hero splits, and grids stay optically balanced on 1440p, 1920px, and ultrawide displays without stretching lines past `68ch`. Full-bleed section backgrounds (`#FBF8F1`, `#062849`) extend cleanly edge-to-edge while inner content stays locked to the centered container. |
