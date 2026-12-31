# Master Antigravity Build Prompt — Gradova International Multi-Page Website

Copy and paste the prompt below directly into **Antigravity** inside your `Gradova International Orbital/` workspace after placing `01_PROJECT_ARCHITECTURE.md`, `02_DESIGN_SYSTEM.md`, `03_PAGE_BLUEPRINTS_AND_COPY.md`, and `04_SEO_PERFORMANCE_AND_QA.md` in the root directory.

---

```text
You are building the complete, production-ready, multi-page website for **Gradova International** (International Education & Study Abroad Consultancy for Pakistani Bachelor's and Master's students targeting Italy, Germany, and Turkey) inside the current workspace (`Gradova International Orbital/`).

### 1. First Step — Inspect Existing Workspace Files & Installed Skills
Before writing any code:
1. Read all four specification files in the root directory:
   - `01_PROJECT_ARCHITECTURE.md`
   - `02_DESIGN_SYSTEM.md`
   - `03_PAGE_BLUEPRINTS_AND_COPY.md`
   - `04_SEO_PERFORMANCE_AND_QA.md`
2. Inspect the existing assets already in this folder:
   - `Gradova hero section layout - Main (1).html` (CRITICAL: preserve and integrate this exact hero section layout and visual direction into `index.html`, harmonizing its colors and typography with our locked design tokens)
   - `Gradova International Orbital Logo.png` (copy to `assets/images/logo.png` and use across Header, Footer, Favicon, and OG meta tags)
3. Leverage our already-installed design/layout repo and active Antigravity skills (`frontend-design`, `copywriting`, `seo-audit`, `schema-markup`, `accessibility`, `core-web-vitals`, `performance`, `web-quality-audit`, `qa-visual-verify`, `chrome-devtools-plugin`) to ensure a bespoke, luxury editorial look with ZERO generic AI-template feel.

### 2. Tech Stack & Architecture Constraints
- Build a **multi-page website** (NOT a single-page app) using clean semantic **HTML5, modular CSS3 (`css/tokens.css`, `base.css`, `components.css`, `animations.css`, `pages.css`), and Vanilla ES6+ JavaScript (`js/main.js`, `animations.js`, `calculator.js`, `filters.js`, `forms.js`)**.
- Create all 14 HTML pages + `404.html`, `mail.php`, `vercel.json`, `robots.txt`, and `sitemap.xml` exactly as defined in `01_PROJECT_ARCHITECTURE.md`.
- **Dual-Mode Email (`mail.php` + Vercel Staging):**
  - Build a secure, sanitized, honeypot-protected `mail.php` handler (with standard `mail()` + ready-to-uncomment PHPMailer SMTP block) for future PHP hosting.
  - Configure `vercel.json` (`cleanUrls: true`, security headers, asset caching) for immediate **Vercel static deployment**.
  - In `js/forms.js`, POST forms to `/mail.php`, and when hosted on Vercel static hosting (where `/mail.php` is not executed), gracefully catch the response and show a polished Emerald Trust confirmation state with a **1-click Pre-Filled WhatsApp handoff** containing all entered form fields so zero leads are lost and zero 404/405 errors occur.

### 3. Locked Visual Design System (Strict Compliance)
- **Color Palette (Follow 60-30-10 Rule — ZERO pure `#000000` black anywhere!):**
  - Midnight Navy `#062849` (Header/Navbar, Hero overlay, Footer, main Headings, and BOLD text on Gold buttons)
  - Education Gold `#D49B27` (Primary CTA buttons, active icons, key accents — ALWAYS paired with Midnight Navy `#062849` bold text, NEVER white text)
  - Light Gold `#E8B94A` (Gold button hover state & subtle highlights)
  - Globe Steel Blue `#7E9EB8` (Country tags, secondary icons, subtle card accents, progress lines)
  - Charcoal Slate `#2A3441` (Body paragraphs, form inputs, nav links on light BG; use `#1A222D` if darker charcoal is ever needed)
  - Muted Slate `#5C6773` (Captions, dates, helper text, metadata)
  - Off-White Porcelain `#F8FAFC` (Main website background paired with Pure White `#FFFFFF` cards)
  - Champagne Tint `#FBF8F1` (Alternate sections: testimonials, scholarships, FAQs, fee transparency)
  - Mist Border `#E2E8F0` (Clean 1px borders for cards, tables, inputs)
  - Emerald Trust `#1E7F5C` (Visa Approved badges, scholarship status, WhatsApp/success indicators)
- **Typography:** Load Google Fonts `Manrope` (Headings, Nav, Buttons, KPIs) + `Source Sans 3` (Body, Guides, Checklists, Tables).
- **Anti-AI Look:** No neon/purple gradients, no floating blobs, no emoji spam, no wrapped 2-line desktop navigation. Use crisp Swiss/editorial grids, generous whitespace, authentic subtle depth, and hardware-accelerated `IntersectionObserver` scroll animations (`translateY` + opacity, staggered grid reveals, timeline progress draw, `prefers-reduced-motion` support).

### 4. Competitive Content & Interactive Features
- Include all verified 2027 official data anchors from `03_PAGE_BLUEPRINTS_AND_COPY.md`: Italy DSU `€7,171.11` cash floor & `€10,179.85` Islamabad bank proof; Germany `€11,904/yr` (`€992/mo`) Blocked Account & DAAD; Turkey `$1,800–$12,000/yr` private tuition & Türkiye Scholarships (YTB).
- Build the interactive **60-Second Tri-Country Eligibility & PKR/EUR Cost Calculator** (`eligibility-calculator.html` + homepage teaser) with instant country recommendation and 1-click pre-filled WhatsApp handoff.
- Build the **DIY vs. Managed Filing** comparison, **3-Bucket Fee Separation** table, **Zero-Forgery Pledge**, and **Non-Guarantee Legal Disclaimers**.
- Update all intake dropdowns strictly to **Fall 2027, Spring 2028, Fall 2028** and all consultation booking slots strictly inside **10:00–19:00 PKT** (`11:00, 12:30, 14:00, 15:30, 17:00, 18:30`).
- Use clean bracketed placeholders (`[Office Street Address]`, `[+92 WhatsApp Number]`, `[Advisor Name]`, `[Real Social URL]`) for business-specific details not yet provided—never invent fake people or fake addresses.

### 5. Mandatory Multi-Viewport QA & Vercel Verification
After building all files:
1. Run visual and responsive checks via `chrome-devtools-plugin` / `qa-visual-verify` across all 4 required breakpoints:
   - **Mobile:** `375px` (zero horizontal scroll, clean slide-out nav drawer, 48px tap targets)
   - **Tablet:** `768px` (clean 2-col grids, balanced layout)
   - **Desktop:** `1280px` (strictly single-line 6-link navbar with zero wrapping, equal-height cards)
   - **Wide Screen:** `1920px` & `2560px` (centered `1360px` max-width container, edge-to-edge full-bleed bands)
2. Verify all internal links, dropdowns, scholarship/FAQ filters, calculator math, scroll animations, `mail.php` PHP syntax (`php -l mail.php` if PHP is installed), and Vercel static form fallback.
3. Prepare the workspace for clean Vercel deployment (`vercel` / Git push) and report a concise summary of all created files and remaining user-fill placeholders.
```
