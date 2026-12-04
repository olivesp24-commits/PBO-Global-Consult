# PBO Global Consults — Design System

**Version:** 1.0 · **Stack:** Next.js (App Router) · React · TypeScript · Tailwind CSS (CSS variables as tokens)
**Positioning:** Strategic Clarity. Exceptional Solutions. Lasting Impact.
**Tagline:** Complexity and Urgency. Simplified. · **Promise:** Beyond Complexity. Into Possibility.

---

## 1. Design Principles

1. **Authority through restraint.** Generous whitespace, few elements per view, one clear action per section.
2. **Clarity over decoration.** The brand promise is simplifying complexity; the UI must demonstrate it.
3. **Gold is a signal, not a fill.** Champagne gold marks emphasis, actions and dividers. Never large gold backgrounds.
4. **Evidence over adjectives.** Layouts give numbers, case studies and credentials room. No invented content: unverified items render as clearly marked placeholders.
5. **Benchmark, don't copy.** Editorial, grid-based quality in the spirit of leading consulting firms, with PBO's own identity.
6. **Flat and crisp.** No drop shadows. Depth comes from borders, tonal surfaces and spacing.

---

## 2. Color Tokens

### 2.1 Brand palette

| Token | Hex | Use |
|---|---|---|
| `navy-950` | `#050E21` | Footer, hero overlay base |
| `navy-900` | `#0A1A3A` | Primary brand, dark sections, headings on light |
| `navy-800` | `#10265A` | Hover on navy surfaces |
| `navy-700` | `#1B3677` | Links on light backgrounds, focus rings |
| `navy-100` | `#E3E8F3` | Tinted surfaces |
| `gold-500` | `#C9A96E` | Champagne gold: accents, buttons on navy, dividers |
| `gold-400` | `#D9C08E` | Hover on gold |
| `gold-200` | `#EFE3C6` | Subtle highlights |
| `gold-700` | `#8A6A2F` | Gold text/icons on ivory or white (AA-safe) |
| `ivory-50` | `#FBF8F1` | Primary page background |
| `ivory-100` | `#F4EFE3` | Alternate section background |
| `ivory-200` | `#E8E0CE` | Borders on ivory |
| `white` | `#FFFFFF` | Cards, forms |
| `ink-900` | `#141B2B` | Body text on light |
| `ink-600` | `#4A5568` | Secondary text |
| `ink-400` | `#8792A2` | Captions, placeholders (large text only) |

### 2.2 Semantic tokens

```css
:root {
  --bg: #FBF8F1;            /* ivory-50 */
  --bg-alt: #F4EFE3;        /* ivory-100 */
  --bg-inverse: #0A1A3A;    /* navy-900 */
  --surface: #FFFFFF;
  --text: #141B2B;
  --text-muted: #4A5568;
  --text-inverse: #FBF8F1;
  --text-inverse-muted: #B9C2D6;
  --accent: #C9A96E;
  --accent-text: #8A6A2F;
  --border: #E8E0CE;
  --border-inverse: rgba(201,169,110,0.35);
  --focus: #1B3677;
  --success: #1F7A4D;
  --error: #B3261E;
  --warning: #9A6700;
}
```

### 2.3 Contrast rules (WCAG 2.2 AA)

- Gold-500 text only on navy-900/950 (large and small). On ivory/white, use gold-700 for text, gold-500 for non-text decoration.
- Body text: ink-900 on ivory-50. Never ink-400 for body copy.
- Verify final pairs with a contrast checker before launch; adjust `gold-700` if any pair falls below 4.5:1.

---

## 3. Typography

| Role | Font | Fallback | Weights |
|---|---|---|---|
| Display / headings | **Cormorant Garamond** (alt: Playfair Display) | Georgia, serif | 500, 600 |
| Body / UI | **Inter** | system-ui, sans-serif | 400, 500, 600 |
| Numerals / data | **JetBrains Mono** | ui-monospace, monospace | 400, 500 |

Load with `next/font` (self-hosted, `display: swap`, subset latin).

### Type scale (desktop → mobile)

| Token | Size / Line height | Mobile | Font | Use |
|---|---|---|---|---|
| `display` | 72/76 | 44/48 | Display 600 | Home hero headline only |
| `h1` | 56/62 | 38/44 | Display 600 | Page titles |
| `h2` | 40/48 | 30/38 | Display 600 | Section titles |
| `h3` | 28/36 | 24/32 | Display 500 | Card/sub-section titles |
| `h4` | 20/28 | 18/26 | Inter 600 | Small headings |
| `body-lg` | 20/32 | 18/30 | Inter 400 | Intros, lead paragraphs |
| `body` | 17/28 | 16/26 | Inter 400 | Default |
| `small` | 14/22 | 14/22 | Inter 400 | Meta, helper text |
| `eyebrow` | 13/16, +0.14em, uppercase | same | Inter 600 | Section labels, gold-700 |
| `stat` | 64/64 | 44/44 | Mono 500 | Key figures (only verified numbers) |

Rules: max line length 68 characters for body; headings in sentence case; eyebrows uppercase; no more than two weights per view.

---

## 4. Spacing, Layout, Grid

- **Base unit:** 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Section padding:** 96px vertical desktop, 64px tablet, 48px mobile.
- **Container:** max-width 1240px, side padding 24px (mobile) / 48px (desktop). Narrow reading width 760px.
- **Grid:** 12 columns desktop (gutter 32), 8 tablet (gutter 24), 4 mobile (gutter 16).
- **Breakpoints:** `sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1536`.
- **Radius:** `0` for images and cards (editorial look), `2px` for buttons and inputs. No pill shapes except tags (`999px`).
- **Elevation:** none. Use 1px `--border` lines and tonal backgrounds.

---

## 5. Components

Each component lives in `components/ui/` (primitives) or `components/sections/` (page blocks), is typed, accessible and documented in Storybook (optional) or an internal `/styleguide` route (noindex).

### 5.1 Buttons

| Variant | Style | Use |
|---|---|---|
| `primary` | Gold-500 bg, navy-950 text; hover gold-400 | Main CTA on navy: **Book a Consultation** |
| `primary-dark` | Navy-900 bg, ivory text; hover navy-800 | Main CTA on light |
| `secondary` | 1px navy-900 border, transparent; hover navy fill | **Explore Our Services** |
| `secondary-inverse` | 1px gold border, ivory text | Secondary CTA on navy |
| `link` | Text + animated arrow, underline in gold | Inline "Read more" |

Sizes: `md` (48px height), `lg` (56px). Min touch target 44px. Focus: 2px `--focus` outline, 2px offset. Disabled: 50% opacity, no pointer.

### 5.2 Navigation

- Sticky header, 80px (64px mobile). Transparent over hero, solid ivory with 1px bottom border after 24px scroll.
- Logo left; links: Home, About, Who We Serve, Services (mega-menu listing nine services), Case Studies, Insights, Contact; right: **Book a Consultation** button.
- Mobile: full-screen navy drawer, focus-trapped, Esc to close, accordion for Services.
- Footer: navy-950, four columns (Brand + tagline, Services, Company, Offices), legal links, social icons, copyright.

### 5.3 Hero

- Variants: `video` (home), `image` (inner pages), `plain` (legal).
- Home: full-bleed video loop (muted, `playsInline`, poster image, `prefers-reduced-motion` shows poster only), navy gradient overlay (navy-950 at 70% to 40%), eyebrow, `display` headline, body-lg sub-copy, two CTAs, scroll cue.
- Inner: 50vh image or navy block with breadcrumb, h1, short intro.

### 5.4 Cards

| Card | Anatomy |
|---|---|
| `ServiceCard` | Numeral (mono, gold-700), title, 2-line summary, arrow link; hover: gold top border grows |
| `AudienceCard` (Who We Serve) | Icon, segment name, challenge, value we bring |
| `CaseStudyCard` | Image, sector tag, title, one verified result, link |
| `InsightCard` | Image, category, title, date, read time |
| `LeaderCard` | Photo (4:5), name, role, qualifications, LinkedIn icon |
| `TestimonialCard` | Quote, name, role, company (only when approved by client) |
| `OfficeCard` | City, address, phone, email, hours, "Get directions" |

### 5.5 Forms

- Fields: text, email, tel, select, multi-select chips (areas of interest), textarea, date/time picker, consent checkbox.
- 48px height, 1px `--border`, white bg; focus border `--focus`; error text `--error` with icon, linked via `aria-describedby`.
- Labels always visible (no placeholder-only labels). Required fields marked in the label text.
- Submit states: idle, loading (spinner, disabled), success panel, error banner.
- Bot protection (Cloudflare Turnstile or reCAPTCHA) and honeypot field.

### 5.6 Other primitives

Accordion (FAQ), Tabs (service detail), Tag/Badge, Breadcrumbs, Pagination, Modal/Dialog, Toast, Tooltip, Skeleton, Stat block, Logo wall (grayscale, color on hover), Timeline (process steps), Pull quote, Download card (brochure/company profile), Map embed, Video player, Cookie banner.

---

## 6. Page Section Patterns

Reusable section blocks so all six designed pages stay consistent:

1. `HeroVideo`, `HeroImage`
2. `IntroSplit` (text + image)
3. `ServicesGrid` (3×3)
4. `AudienceGrid` (7 segments)
5. `StatsBand` (mono numerals; verified figures only)
6. `ValuesRow` (5 values), `MissionVision` (two-column on navy)
7. `LeadershipGrid`
8. `CaseStudyFeature` + `CaseStudyDetail` (Background → Challenge → Intervention → Strategy → Results → Impact)
9. `InsightsList` with filters
10. `TestimonialSlider` (keyboard accessible, no autoplay)
11. `LogoWall`
12. `CTABand` (navy, gold button)
13. `OfficesMap`
14. `EnquiryForm` / `BookingEmbed`

Alternate backgrounds: ivory-50 → white → ivory-100 → navy-900 to create rhythm.

---

## 7. Imagery and Video

- Corporate photography: real executives, boardrooms, city skylines (Abuja, Dubai, London). Placeholders until client photos arrive: label them `PLACEHOLDER` in dev, use neutral navy-tinted stock.
- Treatment: slight navy overlay for text legibility, consistent warm color grade, 16:9 heroes, 4:5 portraits, 3:2 cards.
- Use `next/image`, AVIF/WebP, explicit `sizes`, blur placeholders, `priority` only on the LCP image.
- Icons: Lucide, 1.5px stroke, navy or gold-700.
- **Home hero video:** 30 seconds, loop-safe, under 8MB MP4 + WebM, poster image, muted autoplay, no audio dependency. Brand overlay uses navy.

---

## 8. Motion

| Token | Value |
|---|---|
| `duration-fast` | 150ms |
| `duration-base` | 300ms |
| `duration-slow` | 600ms |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |

- Allowed: fade-up on scroll (16px, once), underline/arrow slide on links, card top-border growth, header background transition, accordion height.
- Library: Framer Motion (`motion`) for scroll reveals; CSS for hover.
- Must respect `prefers-reduced-motion: reduce` (disable transforms, keep opacity).
- No parallax, no autoplaying carousels, no animation longer than 600ms.

---

## 9. Accessibility Standards

- WCAG 2.2 AA target.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order.
- Visible focus on every interactive element; skip-to-content link.
- Full keyboard operation of menu, tabs, accordion, modal, slider, booking widget.
- Alt text for all meaningful images; decorative images `alt=""`.
- Video: captions and a text transcript for any video with speech; no audio autoplay.
- Form errors announced via `aria-live`; color is never the only indicator.
- Minimum touch target 44×44px.

---

## 10. Brand Voice (UI Copy)

- Tone: confident, precise, plain-spoken. Short sentences. No jargon stacking.
- Primary CTAs: **Book a Consultation**, **Explore Our Services**, **Request a Consultation**, **Download Company Profile**.
- Headline pattern: outcome-first ("Clarity for decisions that matter").
- Core copy source of truth: the client brief (About, Mission, Vision, Values, Philosophy, Promise, Tagline). Do not rewrite statements of fact; do not invent clients, statistics, awards, certifications or testimonials.

---

## 11. Instagram and Brand Consistency

- Same palette (navy, champagne gold, ivory), same type pairing (serif headlines, sans body).
- Shared templates: quote cards (navy bg, gold rule, ivory text), insight cards (ivory bg, navy text), office/people cards.
- Keep taglines identical to the site. Link IG feed from footer and Insights page.
- Deliver a one-page social brand sheet exporting these tokens (hex, fonts, logo spacing).

---

## 12. Implementation Notes (Next.js + React + Tailwind)

```ts
// tailwind.config.ts (excerpt)
export default {
  theme: {
    extend: {
      colors: {
        navy: { 950:'#050E21', 900:'#0A1A3A', 800:'#10265A', 700:'#1B3677', 100:'#E3E8F3' },
        gold: { 700:'#8A6A2F', 500:'#C9A96E', 400:'#D9C08E', 200:'#EFE3C6' },
        ivory:{ 50:'#FBF8F1', 100:'#F4EFE3', 200:'#E8E0CE' },
        ink:  { 900:'#141B2B', 600:'#4A5568', 400:'#8792A2' },
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'monospace'],
      },
      borderRadius: { DEFAULT: '2px' },
      boxShadow: { DEFAULT: 'none' },
      maxWidth: { container: '1240px', reading: '760px' },
    },
  },
}
```

- Tokens defined once in `globals.css` (CSS variables) and mapped in Tailwind.
- Component folder: `components/ui`, `components/sections`, `components/layout`.
- Use `class-variance-authority` for variants, `clsx` + `tailwind-merge` for class composition.
- Icons: `lucide-react`. Animation: `motion`.
- Every component ships with: props type, default state, hover, focus, disabled, loading, error, mobile layout.
