# Gradova International — Technical SEO, Performance, Security & QA Checklist

## 1. Technical SEO & Structured Data (Every HTML Page)
- **Unique Meta Tags per Page:** Distinct `<title>` (`50–60 chars`) and `<meta name="description">` (`140–155 chars`) targeting Pakistan + Italy/Germany/Turkey study-abroad intent.
- **Canonical & Open Graph:** Self-referencing `<link rel="canonical">`, `og:title`, `og:description`, `og:image` (using branded social share banner / logo), and `twitter:card="summary_large_image"`.
- **JSON-LD Schema Markup:**
  - `index.html` & `about.html`: `EducationalOrganization` / `LocalBusiness` schema with `name`, `logo`, `openingHoursSpecification` (Mon–Sat 10:00–19:00 PKT), `areaServed: "Pakistan"`, and `contactPoint`.
  - `faqs.html` & homepage FAQ section: Valid `FAQPage` JSON-LD schema matching visible accordion Q&As verbatim.
  - `study-in-*.html` & `guides.html`: `BreadcrumbList` + `Article` schema with `dateModified: "2027-01-01"`.
- **Crawlability:** Clean `robots.txt` and complete `sitemap.xml` listing all 14 public HTML routes (clean URLs without `.html` matching `vercel.json`).

## 2. Performance & Core Web Vitals Targets
- **LCP (`<= 2.5s`):** Preload hero image/logo, use `fetchpriority="high"` on hero visual, inline critical font `<link rel="preconnect">` for Google Fonts (`Manrope` & `Source Sans 3`), and avoid render-blocking scripts (`defer` on all `<script>` tags).
- **CLS (`<= 0.1`):** Explicit `width` and `height` attributes (or `aspect-ratio`) on all `<img>` elements and reserved min-heights on animated containers.
- **Zero External JS Bloat:** Do NOT import jQuery, Bootstrap JS, GSAP, or heavy animation libraries unless already required by the user's installed layout repo; keep scroll animations lightweight with native `IntersectionObserver` + GPU-composited `transform` and `opacity`.

## 3. Accessibility & Contrast Audit
- **WCAG AA/AAA Contrast:**
  - `#062849` (Midnight Navy) on `#F8FAFC` / `#FFFFFF` / `#FBF8F1` → High contrast (> 13:1).
  - `#062849` (Midnight Navy bold text) on `#D49B27` (Education Gold button) → High contrast (> 6.5:1) — strictly enforce Navy text, never white text on Gold!
  - `#2A3441` (Charcoal Slate) on `#F8FAFC` / `#FFFFFF` → High contrast (> 11:1).
  - `#5C6773` (Muted Slate) on `#FFFFFF` / `#F8FAFC` → Accessible contrast (> 5.5:1).
- **Keyboard & Screen Readers:** Skip-to-content link, visible `:focus-visible` Gold/Navy outlines, semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `aria-expanded` on mobile menu & FAQ accordions, descriptive `alt` text on all images.

## 4. `mail.php` & Form Security Verification
- [ ] Honeypot anti-spam field included and validated silently.
- [ ] Email header injection prevented (`str_replace(["\r", "\n"], "", ...)` on subject/reply-to).
- [ ] All inputs sanitized and validated server-side (`mail.php`) and client-side (`js/forms.js`).
- [ ] Intake dropdowns strictly list **Fall 2027, Spring 2028, Fall 2028** (zero expired 2026 dates).
- [ ] Consultation booking slots strictly fall inside **10:00–19:00 PKT** (`11:00, 12:30, 14:00, 15:30, 17:00, 18:30`).
- [ ] Vercel static fallback tested: submitting a form on Vercel shows clean confirmation + 1-click pre-filled WhatsApp handoff with zero console errors or 404/405 alerts.

## 5. Multi-Viewport Visual QA Matrix (Verify Before Vercel Deploy)
Test every page in browser DevTools across all 4 required viewports:
1. **Mobile (`375px × 812px`):** Zero horizontal scroll; mobile drawer opens/closes cleanly; cards stack cleanly; tables scroll horizontally inside `.table-wrap`; WhatsApp FAB does not obscure CTAs.
2. **Tablet (`768px × 1024px`):** Clean 2-column grids; balanced spacing; zero cramped navbar items.
3. **Desktop (`1280px × 800px`):** Single-line 6-link navbar with zero text wrapping; hero fits cleanly above the fold; equal-height cards with aligned CTA baselines.
4. **Wide Screen (`1920px × 1080px` & `2560px`):** Centered `1360px` max-width content container; full-bleed alternate bands (`#FBF8F1`, `#062849`) span edge-to-edge cleanly without stretching body copy.
