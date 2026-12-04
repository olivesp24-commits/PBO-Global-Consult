
# PBO Global Consults — Project Scope

**Version:** 1.0 · **Stack:** Next.js, React, TypeScript, Tailwind CSS, headless CMS
**Companion docs:** `PRD.md`, `DESIGN_SYSTEM.md`

---

## 1. Project Summary

Design-to-code build of a premium corporate consulting website for PBO Global Consults, based on six completed page designs (Home, Services, About, Who We Serve, Case Studies, Contact), extended with the full brief: nine service pages, Insights, credibility features, booking and enquiry routing, international presence, SEO, analytics, security and maintenance.

---

## 2. Objectives

1. Deliver a site that reads as a premium international consulting firm.
2. Build trust with executives, investors and institutions.
3. Convert visitors to enquiries and consultation bookings.
4. Give PBO a CMS it can run without developer help.
5. Keep branding consistent with PBO's Instagram and corporate identity.

---

## 3. In Scope

### 3.1 Design and front-end
- Implementation of the six supplied page designs in Next.js and React.
- Extension of the design system to the remaining templates: service page (×9 via one template), Who We Serve segment blocks, case study detail, insights index and article, legal pages, 404.
- Responsive build for mobile, tablet, desktop.
- Reusable component library per the Design System.
- Subtle animations (scroll reveals, hover states) with reduced-motion support.

### 3.2 Pages and templates
| Area | Deliverable |
|---|---|
| Home | Hero with CTAs and video, introduction, services grid, segments teaser, credibility band, featured case study, latest insights, testimonials, offices teaser, CTA |
| About | Overview, vision, mission, core values, philosophy, leadership profiles |
| Who We Serve | Seven segment sections |
| Services | Overview + 9 service pages from a shared template |
| Case Studies | Index + detail template with verification workflow |
| Insights | Index with filters + article/report/white paper template |
| Contact | Enquiry form, consultation request, booking embed, three offices with interactive map |
| Legal | Privacy Policy, Terms & Conditions, cookie banner |
| System | 404, sitemap, robots |

### 3.3 Functionality
- Enquiry and consultation forms with validation, bot protection, rate limiting.
- Routing to appropriate representatives by service area and office.
- Automated branded acknowledgement emails plus internal notifications.
- Submission backup storage.
- Appointment scheduling via embedded scheduling service.
- Downloadable company profile and corporate brochure.
- Social media links, share buttons, optional Instagram feed embed.
- Interactive map for Abuja, Dubai, London.

### 3.4 CMS
- Headless CMS (Sanity recommended) with schemas for services, leaders, segments, case studies, insights, testimonials, logos/certifications, offices, routing rules, site settings.
- Editor roles, draft/publish workflow, preview, on-demand revalidation.
- Editor training session and a short written guide.

### 3.5 Technical
- SEO: metadata, Open Graph, structured data, sitemap, robots, redirects, image optimisation.
- Google Analytics 4 and Search Console setup, consent-gated; conversion events configured.
- Performance optimisation against Core Web Vitals targets.
- Security: HTTPS, security headers, secret management, dependency auditing.
- Accessibility to WCAG 2.2 AA.
- Hosting, domain connection, SSL, CI/CD, staging and production environments.
- Backups, uptime and error monitoring, rollback procedure.
- Maintenance arrangement (see §8).

### 3.6 Brand consistency
- One-page social brand sheet (colors, type, tagline usage) aligned with the website for Instagram.
- Footer and Insights links to Instagram and other provided channels.

### 3.7 Media
- Homepage introduction video integration (supplied or generated hero video, optimised).
- Placeholder corporate imagery in brand treatment until client photography is supplied; replacement of placeholders as assets arrive.

---

## 4. Out of Scope (v1)

- Writing full copy for services, segments, case studies and insights (supplied by PBO; copy editing and placement included).
- Original photography, videography, professional video production.
- Logo design or brand identity redesign.
- Multi-language versions.
- Client portal, member areas, payments, e-commerce.
- CRM integration (HubSpot, Salesforce); can be added in Phase 2.
- Paid media, ongoing SEO content production, link building.
- Legal drafting of Privacy Policy and Terms (PBO's legal advisor; template placement included).
- Domain registration and purchase of paid third-party licences (fonts, stock, scheduling, map and email plans billed to PBO).

---

## 5. Deliverables

1. Production website on custom domain.
2. Source code repository (Git) with README, environment setup and deployment guide.
3. Design system implemented in code (component library, tokens).
4. CMS with seeded structure and editor guide.
5. Email templates (acknowledgement + internal notification).
6. Analytics and Search Console configuration, event list.
7. Launch checklist signed off against PRD §8.
8. Handover: credentials list, backup and rollback procedure, maintenance plan.
9. Social brand sheet.

---

## 6. Phases and Milestones

Durations are estimates for a small team and assume timely content; adjust at kickoff.

| Phase | Work | Output | Est. |
|---|---|---|---|
| 0. Kickoff | Confirm scope, CMS, scheduling, maps and email providers; collect assets and access; content tracker | Approved scope, asset checklist | 2–3 days |
| 1. Foundation | Next.js project, TypeScript, Tailwind tokens, fonts, layout shell, header/footer, CI/CD, staging | Running staging site | 1 week |
| 2. Components | UI primitives and section blocks per Design System | Component library | 1 week |
| 3. Core pages | Home, About, Who We Serve, Services index, Contact (static content first) | 5 pages on staging | 1.5 weeks |
| 4. CMS and dynamic templates | CMS schemas; service ×9, case studies, insights; preview and revalidation | Editable content live on staging | 1.5 weeks |
| 5. Forms and booking | Enquiry/consultation forms, routing, emails, storage, scheduling embed, map | Working conversion system | 1 week |
| 6. Technical | SEO, structured data, analytics, consent, security headers, performance, accessibility | Meets PRD §5 targets | 1 week |
| 7. Content integration | Real copy, photos, leaders, case studies, logos, certifications, legal pages | No placeholders | 1–2 weeks (content-dependent) |
| 8. QA and UAT | Cross-browser/device, a11y, e2e tests, client review rounds | Defect list closed | 1 week |
| 9. Launch | DNS cutover, redirects, monitoring, Search Console submission, backups verified | Live site | 2–3 days |
| 10. Hypercare | Bug fixes and tuning | Stable site | 2 weeks |

**Total (typical):** about 9–11 weeks including content waiting time.

### Milestone sign-offs
M1 Foundation on staging · M2 Core pages · M3 CMS + templates · M4 Forms/booking working · M5 Content complete · M6 UAT passed · M7 Live.

---

## 7. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| PBO sponsor / decision-maker | Approvals, content sign-off, timely feedback (target 2 business days) |
| PBO content owner | Supplies and verifies copy, photos, case studies, testimonials, logos |
| PBO legal reviewer | Privacy, Terms, claims review |
| Design / front-end lead | Design system, UI implementation, responsiveness |
| Full-stack developer (or Antigravity agent with human review) | Next.js build, CMS, forms, integrations, performance, security |
| QA | Test plan, accessibility and cross-browser checks |

When using an AI coding agent for implementation, every pull request is reviewed by a human before merging to `main`.

---

## 8. Post-Launch Maintenance and Backup (Proposed)

| Item | Frequency |
|---|---|
| Dependency and security updates | Monthly |
| CMS and submission database backups | Daily (database), weekly export (CMS) |
| Uptime and error monitoring review | Continuous alerts, monthly report |
| Performance and SEO review (Core Web Vitals, Search Console) | Quarterly |
| Content support (small edits, new insight templates) | Per support agreement |
| Restore test | Quarterly |

Support terms (hours, response times, retainer) to be agreed separately.

---

## 9. Assumptions

1. PBO supplies content, imagery and legal copy within the agreed windows.
2. English only for v1.
3. Recommended defaults (Sanity, Cal.com, Resend, Vercel, Google Maps or Mapbox) are accepted unless PBO states otherwise at kickoff.
4. PBO owns accounts for domain, hosting, analytics, CMS, email and scheduling; developers are added as collaborators.
5. Three locations (Abuja, Dubai, London) represented per PBO's written confirmation.
6. Third-party subscription costs are borne by PBO.
7. Up to two consolidated rounds of design/content feedback per milestone.

---

## 10. Constraints

- No unverifiable claims, statistics, logos or testimonials may be published.
- Brand palette fixed: deep navy, champagne gold, white and warm ivory.
- Performance, accessibility and security targets in PRD §5 are launch requirements.

---

## 11. Change Control

Requests outside this scope are logged, estimated for time and cost, and approved by the PBO sponsor before work begins. Examples: additional languages, CRM integration, client portal, extra page templates.

---

## 12. Risks (summary)

Late or unverified content; unclear office representation; hero video weight; email deliverability; legal copy delay; tool-choice changes mid-build. Mitigations are listed in PRD §10.

---

## 13. Acceptance

The project is complete when the PRD §8 launch checklist is satisfied, the site is live on the production domain, handover deliverables are delivered, and the PBO sponsor signs off.
