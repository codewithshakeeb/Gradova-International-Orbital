# Gradova International — Project Architecture & Deployment Specification

## 1. Brand & Workspace Context
- **Brand Name:** Gradova International
- **Core Niche:** International Education & Study Abroad Consultancy for Pakistani Bachelor's and Master's students targeting **Italy, Germany, and Turkey**.
- **Existing Assets in Root Directory (`Gradova International Orbital/`):**
  - `Gradova hero section layout - Main (1).html` — Reference hero layout provided by the founder. Must be integrated as the homepage hero in `index.html`, harmonized with the locked design tokens in `02_DESIGN_SYSTEM.md`.
  - `Gradova International Orbital Logo.png` — Official brand logo. Move or copy into `assets/images/logo.png` (and keep root reference intact if needed) and use across Header, Footer, Favicon, and Open Graph metadata. Never redraw or replace with generic icon text.
- **Tech Stack:** Pure, production-grade **HTML5, Modular CSS3, and Vanilla JavaScript (ES6+)** — zero React/Vue/Next.js overhead, zero heavy UI frameworks, instant static load speed.
- **Architecture:** Strict **Multi-Page Website** (not a Single-Page Application). Every core destination, service, tool, and resource has its own clean, crawlable `.html` route.

## 2. Target Directory & File Structure

```text
Gradova International Orbital/
├── index.html                      # Homepage (Hero from Main (1).html + 9 high-converting sections)
├── study-in-italy.html             # Italy Public Unis, DSU (€7,171.11), ISEE, €10,179.85 Bank Proof
├── study-in-germany.html           # Germany Public Unis, €11,904 Blocked Account, DAAD, APS
├── study-in-turkey.html            # Turkey Private ($1.8k-$12k/yr) & Türkiye Scholarships (YTB)
├── scholarships.html               # Filterable Tri-Country Scholarship Hub (IT / DE / TR)
├── services.html                   # 6 Core Services + DIY vs. Managed Filing + 3-Bucket Fee Rules
├── process.html                    # 7-Step Month-by-Month Student Journey (M-9 to Departure)
├── eligibility-calculator.html     # Interactive 60-Second Eligibility & PKR/EUR Cost Matcher
├── guides.html                     # 2027 Student & Parent Guides Hub (Articles + Checklists)
├── about.html                      # Brand Story, Mission, Real Team Profiles & Office Transparency
├── faqs.html                       # Categorized Parent & Student FAQ Accordion
├── contact.html                    # Consultation Booking (PKT Slots) + Direct Assessment Form
├── privacy.html                    # Privacy Policy
├── terms.html                      # Terms, Non-Guarantee & Anti-Forgery Policy
├── 404.html                        # Branded 404 Page with Quick Navigation
├── mail.php                        # PHP Email Handler for Forms (cPanel / PHP Hosting Ready)
├── vercel.json                     # Vercel Clean URLs, Headers & Static Deployment Config
├── robots.txt                      # Search Engine Crawl Rules
├── sitemap.xml                     # Complete Multi-Page XML Sitemap
├── assets/
│   ├── images/
│   │   ├── logo.png                # Copied from Gradova International Orbital Logo.png
│   │   └── ...                     # Optimized WebP editorial photography & icons
│   └── fonts/                      # Optional local fallback (Google Fonts primary)
├── css/
│   ├── tokens.css                  # Locked Color Variables, Typography, Spacing & Breakpoints
│   ├── base.css                    # Reset, Typography, Layout Containers, Utility Classes
│   ├── components.css              # Header, Footer, Buttons, Cards, Tables, Modals, Badges
│   ├── animations.css              # Hardware-Accelerated Scroll Reveal & Micro-Interactions
│   └── pages.css                   # Page-Specific Layouts (Hero, Calculator, Country Pages)
└── js/
    ├── main.js                     # Mobile Drawer, Sticky Header, Dropdowns, Active Nav States
    ├── animations.js               # IntersectionObserver Scroll Reveals & Counter Animations
    ├── calculator.js               # Tri-Country Eligibility & Cost Estimator + WhatsApp Handoff
    ├── filters.js                  # Scholarship & FAQ Category Filtering + Accordion Logic
    └── forms.js                    # Validation, Dual-Mode mail.php / Vercel Fallback & WhatsApp
```

## 3. Dual-Environment Form & Email Architecture (`mail.php` + Vercel)

Because the website is being deployed to **Vercel first** (static hosting) and uses **`mail.php`** for server-side email delivery when moved to PHP hosting (cPanel/shared/VPS), `forms.js` and `mail.php` MUST work seamlessly in both environments without throwing 404 or 405 errors.

### A. `mail.php` Specification (PHP Hosting Ready)
- Accepts `POST` JSON or `application/x-www-form-urlencoded` requests from:
  1. Homepage 4-Field Quick Assessment Form
  2. Full Free Profile Assessment Modal / Contact Form
  3. Consultation Slot Booking Form (`10:00–19:00 PKT`)
- **Security Requirements:**
  - Server-side input sanitization (`htmlspecialchars`, `filter_var($email, FILTER_VALIDATE_EMAIL)`).
  - Hidden honeypot field (`website_url`) to silently block spam bots.
  - Strict method check (`POST` only) and JSON response (`{"status":"success","message":"..."}` or `{"status":"error","message":"..."}`).
  - Configurable recipient constants at top of file:
    - `$TO_EMAIL = "[Official Gradova Email e.g. admissions@gradovainternational.com]";`
    - `$FROM_EMAIL = "[No-Reply Domain Email e.g. noreply@gradovainternational.com]";`
  - Clean HTML email template formatting all submitted fields (Form Type, Full Name, WhatsApp Number, Email, City, Qualification, CGPA/Percentage, Preferred Country, Intake, Budget, Preferred PKT Slot, Notes).
  - Ready-to-uncomment PHPMailer SMTP configuration block alongside standard PHP `mail()` so switching to SMTP takes 2 minutes.

### B. `js/forms.js` Dual-Mode Behavior (Vercel-Safe)
1. Validate all required fields client-side with clear inline Charcoal/Emerald/Error states (never browser default alerts).
2. Attempt `fetch('/mail.php', { method: 'POST', body: formData })`.
3. **If PHP backend responds `200 OK` with JSON `status: "success"`:** Display the branded Emerald Trust (`#1E7F5C`) confirmation state + optional 1-click WhatsApp confirmation button.
4. **If running on Vercel static hosting** (where `/mail.php` returns `404`, `405`, or raw PHP source text instead of valid JSON):
   - Gracefully catch the non-PHP response so the user NEVER sees a broken error message.
   - Display a polished confirmation card confirming their details are formatted and provide a **1-click Pre-Filled WhatsApp Send Button** containing their exact form answers (`https://wa.me/[WHATSAPP_NUMBER]?text=...`) so zero leads are lost during Vercel staging!

## 4. Vercel Deployment Configuration (`vercel.json`)
Include a root `vercel.json` configured with:
- `"cleanUrls": true` (so `/study-in-italy` serves `study-in-italy.html` cleanly).
- `"trailingSlash": false`
- Security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`).
- Long-term cache headers for `/assets/*`, `/css/*`, and `/js/*`.
