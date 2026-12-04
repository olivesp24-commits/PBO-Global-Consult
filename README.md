# PBO Global Consults — Corporate Website

**Positioning:** Strategic Clarity. Exceptional Solutions. Lasting Impact.  
**Tagline:** Complexity and Urgency. Simplified.  
**Promise:** Beyond Complexity. Into Possibility.

Built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, implementing `DESIGN_SYSTEM.md`, `PRD.md`, and `PROJECT_SCOPE.md`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Architecture & Key Routes

- `/` — Homepage (Hero with 30s intro brief modal, Company Introduction, 3x3 Services Grid, Who We Serve teaser, Institutional Architecture & Verification band, Case Studies, Insights, Testimonial Slider, Interactive Abuja/Dubai/London Corridor Map, CTA Band)
- `/about` — Overview, Vision, Mission, Core Values, Philosophy, Leadership Profiles (with modal detail), Downloadable Corporate Profile
- `/who-we-serve` — All 7 institutional & enterprise client segments with contextual service links and prefilled CTAs
- `/services` & `/services/[slug]` — Overview + 9 dedicated service pages from a shared SEO-ready template
- `/case-studies` & `/case-studies/[slug]` — Sector/practice filters and 6-stage detail template with mandatory verification gate (`PRD CS-3`)
- `/insights` & `/insights/[slug]` — Category/keyword/pagination index and publication detail template
- `/contact` — Advisory intake (Corporate Enquiry, Consultation Request, Cal.com/Calendly scheduling tab), practice routing (`/api/enquiry`), and Abuja/Dubai/London locations
- `/privacy-policy`, `/terms-and-conditions`, `/styleguide` (`noindex`), `/sitemap.xml`, `/robots.txt`

## Content Governance Reminder

Per `PRD.md §1.5`, unverified client-supplied content (leadership names/portraits, case study metrics, testimonials, logos, registration numbers, and confirmed office street addresses) is explicitly flagged as a placeholder until signed off by PBO Global Consults.
