# PBO Global Consults — Product Requirements Document (PRD)

**Version:** 1.0 · **Status:** Draft for build · **Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS
**Companion docs:** `DESIGN_SYSTEM.md`, `PROJECT_SCOPE.md`

---

## 1. Overview

### 1.1 Purpose
Build a premium, internationally competitive corporate website for PBO Global Consults, a strategic management consulting and corporate advisory firm. The site must build credibility, attract corporate clients, and convert visitors into genuine business enquiries.

### 1.2 Goals
| # | Goal | How it is measured |
|---|---|---|
| G1 | Look and feel like a premium international consulting firm | Stakeholder sign-off on design; qualitative review |
| G2 | Build trust with CEOs, investors and institutions | Leadership, credentials, case studies, testimonials present and verified |
| G3 | Communicate services and expertise clearly | Nine dedicated service pages live |
| G4 | Demonstrate capability and achievements | Case study and insight sections published |
| G5 | Attract local and international opportunities | Presence for Abuja, Dubai, London; international SEO basics |
| G6 | Convert visitors to enquiries | Enquiry and booking submissions tracked as GA4 conversions |

### 1.3 Non-goals (v1)
- Client login/portal, e-commerce, payments.
- Multi-language (English only at launch; architecture should allow i18n later).
- Custom-built scheduling engine (use an embedded scheduling service).
- Paid advertising landing pages.

### 1.4 Brand
- Tagline: **Complexity and Urgency. Simplified.**
- Promise: **Beyond Complexity. Into Possibility.**
- Positioning: Strategic Clarity. Exceptional Solutions. Lasting Impact.
- Visual direction: deep navy, champagne gold, white and warm ivory (see Design System).

### 1.5 Content integrity rule
All statistics, client results, logos, certifications, testimonials and partner claims must be accurate and verifiable. Anything not supplied by the client is rendered as a clearly flagged placeholder in development and **must not ship** to production unverified.

---

## 2. Users and Audiences

### 2.1 Primary visitors
CEOs and founders, investors, government and public-sector officials, financial-institution executives, multinational procurement/strategy leads, family-business owners, SME owners, developers in infrastructure and real estate.

### 2.2 Key jobs to be done
1. "Understand quickly what PBO does and whether it is credible."
2. "Find the service relevant to my problem."
3. "See proof it has worked for organisations like mine."
4. "Contact or book a conversation with the right person."
5. "Read thinking that shows expertise."

### 2.3 Internal users (PBO staff)
Marketing/content editors who publish insights and case studies; admins who receive and route enquiries; leadership who approve content.

---

## 3. Information Architecture

```
/                       Home
/about                  About Us (overview, vision, mission, values, philosophy, leadership)
/who-we-serve           Who We Serve (7 segments)
/services               Services overview
/services/[slug]        9 service pages
/case-studies           Case studies index
/case-studies/[slug]    Case study detail
/insights               Insights & Publications index (filters)
/insights/[slug]        Article / report / white paper detail
/contact                Contact, enquiry form, consultation booking
/locations              (or section on /contact) Abuja, Dubai, London
/privacy-policy
/terms-and-conditions
/sitemap.xml  /robots.txt  /404
```

### Service slugs
`business-strategy`, `marketing-and-brand-growth`, `operations-management`, `technology-and-digital-innovation`, `organisational-transformation`, `business-analytics`, `corporate-finance`, `mergers-and-acquisitions`, `sustainability-and-esg`.

### Primary navigation
Home · About · Who We Serve · Services · Case Studies · Insights · Contact · [Book a Consultation]

---

## 4. Functional Requirements

Priority: **P0** = launch-blocking, **P1** = should ship at launch, **P2** = post-launch.

### 4.1 Homepage
| ID | Requirement | Pri |
|---|---|---|
| H-1 | Full-bleed hero with headline, sub-copy and two prominent CTAs: **Book a Consultation** (to booking) and **Explore Our Services** (to /services) | P0 |
| H-2 | Short corporate introduction video as hero background or modal (30s; muted loop with poster; reduced-motion fallback) | P1 |
| H-3 | Company introduction: what PBO does and the value it offers | P0 |
| H-4 | Services overview grid linking to all nine service pages | P0 |
| H-5 | Who We Serve teaser | P1 |
| H-6 | Credibility band: verified stats, logos, certifications (only verified items render) | P1 |
| H-7 | Featured case study and latest insights (CMS-driven) | P1 |
| H-8 | Testimonials (approved only) | P1 |
| H-9 | Offices teaser (Abuja, Dubai, London) and final CTA band | P0 |

### 4.2 About Us
| ID | Requirement | Pri |
|---|---|---|
| A-1 | Company overview using approved copy from the brief | P0 |
| A-2 | Vision, Mission, then **Core Values** immediately after (Integrity, Innovation, Partnership, Results-Driven, Global Perspective) | P0 |
| A-3 | Our Philosophy section | P0 |
| A-4 | Leadership: Founder, CEO, COO, CFO and management team with photo, role, qualifications, experience summary, LinkedIn link (when provided) | P0 |
| A-5 | Leader detail view (modal or `/about/[slug]`) for longer bios | P2 |
| A-6 | Downloadable company profile CTA | P1 |

### 4.3 Who We Serve
| ID | Requirement | Pri |
|---|---|---|
| W-1 | Seven segments: Government and public-sector institutions; SMEs and growing businesses; Family-owned businesses; International investors; Financial institutions; Multinational companies; Infrastructure and real estate developers | P0 |
| W-2 | Each segment states the challenges PBO helps solve and the value PBO brings | P0 |
| W-3 | Each segment links to relevant services and a contextual CTA | P1 |

### 4.4 Services (nine pages)
| ID | Requirement | Pri |
|---|---|---|
| S-1 | Services index with all nine services | P0 |
| S-2 | Each service page: overview, what we offer, problems we solve, client benefits, typical approach/process, related case studies/insights, CTA | P0 |
| S-3 | Shared template, content from CMS, unique SEO title/description per page | P0 |
| S-4 | Prefill the enquiry form with the selected service when the CTA is clicked | P1 |

### 4.5 Corporate Credibility
| ID | Requirement | Pri |
|---|---|---|
| C-1 | Leadership profiles (see A-4) | P0 |
| C-2 | Client testimonials with name, role, company, permission recorded | P1 |
| C-3 | Verified client and partner logos | P1 |
| C-4 | Corporate registration details and certifications (display registration numbers and certificates supplied by PBO) | P1 |
| C-5 | Downloadable company profile and brochure (PDF; download tracked as GA4 event) | P1 |
| C-6 | Strategic partnerships and professional affiliations section | P1 |

### 4.6 Case Studies
| ID | Requirement | Pri |
|---|---|---|
| CS-1 | Index with filters by sector and service | P1 |
| CS-2 | Detail template: Client background · Business challenge · PBO's intervention · Strategy implemented · Measurable results · Business impact | P0 |
| CS-3 | CMS fields include a mandatory "Verified by / date verified" field; unverified studies cannot be published | P0 |
| CS-4 | Client anonymisation option (sector and region only) | P1 |

### 4.7 Insights and Publications
| ID | Requirement | Pri |
|---|---|---|
| I-1 | Content types: business and investment articles, corporate strategy insights, leadership and management advice, industry reports, market analysis, white papers, quarterly business outlooks | P0 |
| I-2 | Index with category filter, search, pagination | P1 |
| I-3 | Article template: author, date, read time, share links, related articles | P0 |
| I-4 | Gated or open PDF downloads for reports/white papers | P1 |
| I-5 | Newsletter subscribe (email capture) | P2 |
| I-6 | RSS feed | P2 |

### 4.8 Contact and Consultation System
| ID | Requirement | Pri |
|---|---|---|
| E-1 | Enquiry form: name, email, phone, company name, role, country, company size (optional), areas of interest (multi-select of the nine services plus "Other"), message, consent checkbox | P0 |
| E-2 | Consultation request: same fields plus preferred date/time | P0 |
| E-3 | Appointment scheduling via embedded scheduling service (Cal.com or Calendly), confirmed by email with calendar invite | P0 |
| E-4 | **Routing:** enquiries delivered to the appropriate PBO representative by area of interest and/or office (routing table maintained in config/CMS) | P0 |
| E-5 | **Automated acknowledgement email** to the sender (branded, includes summary and expected response time) | P0 |
| E-6 | Internal notification email to the routed representative(s) with all fields | P0 |
| E-7 | Server-side validation (Zod), rate limiting, honeypot, bot challenge (Turnstile/reCAPTCHA) | P0 |
| E-8 | Store submissions (database or CMS) as a backup record in case email fails | P1 |
| E-9 | GA4 conversion events: `enquiry_submitted`, `consultation_booked` | P0 |
| E-10 | Success and error states, accessible announcements | P0 |

### 4.9 International Presence
| ID | Requirement | Pri |
|---|---|---|
| L-1 | Three location blocks: Abuja, Dubai, London | P0 |
| L-2 | Per location: address, phone, email, hours, office or representative description, photograph | P0 |
| L-3 | Interactive map with a marker per office (Google Maps or Mapbox; keyed domain-restricted) | P1 |
| L-4 | Accuracy gate: all addresses and descriptions confirmed by PBO in writing before launch; where an office is a representative presence rather than a physical office, the copy must say so | P0 |
| L-5 | `LocalBusiness`/`Organization` structured data per location | P1 |

### 4.10 Global
| ID | Requirement | Pri |
|---|---|---|
| X-1 | Header, mega-menu, footer, breadcrumbs | P0 |
| X-2 | Social integration: footer icons (LinkedIn, Instagram, others supplied), share buttons on insights, optional Instagram feed embed | P1 |
| X-3 | Cookie consent banner gating analytics | P0 |
| X-4 | Privacy Policy and Terms & Conditions pages (copy supplied or drafted by PBO's legal advisor) | P0 |
| X-5 | Custom 404 and error pages | P0 |

---

## 5. Non-Functional Requirements

### 5.1 Performance
- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95 on key templates.
- Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- Images via `next/image` (AVIF/WebP), fonts via `next/font`, route-level code splitting, static generation/ISR for content pages, video lazy-loaded with poster.

### 5.2 Responsiveness
Fully functional and designed at 360, 768, 1024, 1280, 1536px. No horizontal scroll. Tablet layouts designed explicitly, not stretched.

### 5.3 SEO
- Unique title/description/OG image per page; canonical URLs; `sitemap.xml`; `robots.txt`.
- JSON-LD: `Organization`, `LocalBusiness` (×3), `Article`, `BreadcrumbList`, `Service`.
- Clean slugs, semantic headings, image alt text, internal linking between services, case studies and insights.
- Google Search Console verified; sitemap submitted.
- Hreflang prepared for future markets (not active in v1).

### 5.4 Analytics
GA4 via consent-gated script; events: CTA clicks, form start/submit, booking, downloads, outbound social clicks, video play. Search Console linked to GA4.

### 5.5 Security
- HTTPS everywhere with HSTS; security headers (CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protections).
- Secrets in environment variables only; no secrets in client bundles.
- Form protection: validation, sanitisation, rate limiting, bot challenge, no sensitive data logged.
- Dependency auditing in CI; admin/CMS behind authentication with MFA.

### 5.6 Accessibility
WCAG 2.2 AA (see Design System §9).

### 5.7 Reliability, backup and maintenance
- Hosting with automated deployments, preview environments and instant rollback (Vercel recommended).
- Content backups: CMS exports scheduled; submission database daily backups; code in Git with protected `main`.
- Uptime monitoring and error tracking (e.g. Sentry); email delivery monitoring.
- Maintenance plan: monthly dependency/security updates, quarterly performance and SEO review (see Project Scope).

### 5.8 Privacy and compliance
Cookie consent, privacy policy covering data collected via forms and analytics, data-retention rule for enquiries, compliance with applicable data-protection law in the markets served (Nigeria, UAE, UK/EU visitors). Legal review by PBO.

---

## 6. Technical Architecture

| Layer | Choice |
|---|---|
| Framework | Next.js (latest stable), App Router, React Server Components, TypeScript strict |
| Styling | Tailwind CSS with design tokens (CSS variables); `class-variance-authority` |
| Animation | Framer Motion (`motion`) + CSS |
| Content | Headless CMS (Sanity recommended; Strapi alternative) for services, leadership, case studies, insights, testimonials, logos, offices |
| Forms | React Hook Form + Zod; Next.js Route Handlers / Server Actions |
| Email | Resend (or equivalent) with React Email templates for acknowledgement and internal notifications |
| Scheduling | Embedded Cal.com or Calendly |
| Database (submission backup) | Postgres via managed provider (Neon/Supabase) or CMS dataset |
| Maps | Google Maps JS API or Mapbox GL |
| Analytics | GA4 + Search Console; consent management |
| Hosting | Vercel (or equivalent), custom domain, managed SSL |
| Quality | ESLint, Prettier, TypeScript, Playwright (e2e), axe (a11y), Lighthouse CI |
| CI/CD | GitHub Actions → preview deploys per PR → production on merge to `main` |

### Suggested repo structure
```
/app
  (site)/page.tsx, about/, who-we-serve/, services/[slug]/, case-studies/[slug]/,
  insights/[slug]/, contact/, privacy-policy/, terms-and-conditions/
  api/enquiry/route.ts, api/revalidate/route.ts
  sitemap.ts, robots.ts, not-found.tsx
/components/ui  /components/sections  /components/layout
/lib  (cms client, email, validation, analytics, routing rules)
/content  (fallback/static copy from the brief)
/public  (fonts if self-hosted, placeholders, favicons)
/emails  (React Email templates)
```

### Data models (CMS)
- **Service:** title, slug, summary, overview, offerings[], problemsSolved[], benefits[], process[], relatedCaseStudies[], seo.
- **Leader:** name, role, photo, qualifications[], experience, linkedin, order.
- **Segment (Who We Serve):** name, icon, challenges[], valueWeBring, relatedServices[].
- **CaseStudy:** title, slug, sector, services[], clientName/anonymised, background, challenge, intervention, strategy, results[] (metric, value, source), impact, verifiedBy, verifiedDate, status.
- **Insight:** title, slug, type (article/report/white paper/outlook/market analysis), author, date, body, pdf, tags, seo.
- **Testimonial:** quote, name, role, company, permissionConfirmed, photo.
- **Partner/Logo/Certification:** name, logo, type, verifiedBy, url, certificateFile.
- **Office:** city, address, phone, email, hours, description, photos[], lat, lng, representativeOnly (bool).
- **RoutingRule:** serviceArea, office, recipientEmails[].
- **SiteSettings:** socials, GA ID, legal pages, default SEO, brochure file.

---

## 7. Content Requirements and Dependencies (client-supplied)

| Item | Needed from | Needed by |
|---|---|---|
| Final logo files (SVG/PNG), brand guide | PBO | Week 1 |
| Approved copy: About, Mission, Vision, Values, Philosophy (provided in brief) | PBO | Done |
| Copy for 9 services, 7 segments, homepage headline | PBO / copywriter | Before content build |
| Leadership photos, titles, qualifications, experience, LinkedIn URLs | PBO | Before About build |
| Verified case studies with sources | PBO | Before launch |
| Testimonials with written permission | PBO | Before launch |
| Client/partner logos with usage permission | PBO | Before launch |
| Registration numbers and certifications | PBO | Before launch |
| Company profile and brochure PDFs | PBO | Before launch |
| Office addresses, phones, emails, photos for Abuja, Dubai, London | PBO | Before Contact build |
| Routing table (who receives which enquiry) | PBO | Before form build |
| Legal copy: Privacy Policy, Terms | PBO / legal | Before launch |
| Social handles (Instagram, LinkedIn, others) | PBO | Before footer build |
| Introduction video (or approved generated hero video) | Design | Before launch |
| Domain, DNS access | PBO | Before staging go-live |

---

## 8. Acceptance Criteria (Launch Checklist)

**Content and accuracy**
- [ ] No placeholder text, images or figures remain.
- [ ] Every statistic, result, testimonial, logo and certification is verified and signed off.
- [ ] Office details for Abuja, Dubai and London confirmed.

**Functionality**
- [ ] All nine service pages, six core pages, Insights and legal pages live and linked.
- [ ] Enquiry form routes to the correct representative; acknowledgement email arrives; submission stored.
- [ ] Booking flow creates a confirmed appointment with calendar invite.
- [ ] Downloads (company profile, brochure) work and are tracked.
- [ ] All links and navigation work; no 404s in crawl.

**Quality**
- [ ] Lighthouse and Core Web Vitals targets met on Home, a service page, an insight page and Contact.
- [ ] axe shows no critical/serious violations; keyboard-only walkthrough passes.
- [ ] Verified on iOS Safari, Android Chrome, desktop Chrome, Safari, Firefox, Edge.

**Technical**
- [ ] HTTPS and security headers verified; secrets not exposed.
- [ ] GA4 and Search Console live; conversions firing; consent banner functioning.
- [ ] Sitemap and robots live; structured data validated.
- [ ] Backups and uptime monitoring active; rollback tested.

**Brand**
- [ ] Palette, type and messaging consistent across all pages and with Instagram.

---

## 9. Success Metrics (first 90 days after launch)

Baselines to be set at launch, then tracked: enquiry and booking conversion rate, qualified enquiries per month, organic search impressions/clicks, top landing pages, bounce/engagement rate, Core Web Vitals pass rate, brochure downloads, insight reads. Targets to be agreed with PBO once baseline data exists.

---

## 10. Risks and Open Questions

| Risk / Question | Mitigation / Owner |
|---|---|
| Client content (bios, case studies, testimonials, logos) arrives late | Build with flagged placeholders; content gate before launch; weekly content tracker |
| Unverifiable claims create reputational risk | Mandatory verification fields in CMS; sign-off step |
| Whether each of Abuja, Dubai and London is a full office or representative presence | PBO to confirm; copy and structured data adapt |
| Hero video quality and file size | Provide poster fallback, compress, lazy-load |
| Email deliverability across regions | Authenticated domain (SPF, DKIM, DMARC), tested inboxes |
| Choice of CMS and scheduling tool | Confirm at kickoff; defaults: Sanity, Cal.com |
| Legal copy for Privacy/Terms | PBO to supply or appoint legal reviewer |
| Gated vs open reports | PBO decision |
