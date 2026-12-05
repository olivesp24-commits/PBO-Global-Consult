import type { InsightCategory, InsightItem } from "./types";

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "Corporate Strategy",
  "Business & Investment",
  "Leadership & Management",
  "Industry Report",
  "Market Analysis",
  "White Paper",
  "Quarterly Outlook",
];

export const INSIGHTS: InsightItem[] = [
  {
    slug: "cross-border-corridor-strategy-2026",
    title:
      "Capital Allocation Across the Abuja, Dubai, and London Corridor: A Boardroom Framework",
    category: "Quarterly Outlook",
    author: "Toluwani Akinsande",
    authorRole: "Chief Financial Officer, Corporate Finance Desk",
    publishedAt: "2026-11-18",
    readTime: "7 min read",
    excerpt:
      "How boards and institutional investors can structure governance, FX resilience, and cross-border partnerships between West Africa, MENA, and European capital markets.",
    keyTakeaways: [
      "Treat corridor expansion as a capital-stack and governance design exercise, not solely a commercial sales launch.",
      "Anchor cross-border structures in auditable reporting standards recognised across Abuja, DIFC, and London.",
      "Sequence local operational partnerships ahead of heavy fixed-capital commitments.",
    ],
    body: [
      "As capital flows between West Africa, the Gulf, and Europe grow more selective, executive teams face a dual mandate: capturing high-growth regional demand while satisfying the governance and risk-return thresholds of international capital.",
      "Boards that succeed across the Abuja, Dubai, and London corridor rarely rely on ad-hoc opportunism. Instead, they establish clear capital-allocation guardrails: ring-fencing currency mismatches, standardising subsidiary reporting, and embedding transparent commercial due diligence before committing balance-sheet capacity.",
      "In this briefing, our Strategy and Corporate Finance desks outline a practical diagnostic for evaluating corridor readiness across legal structuring, treasury resilience, local operating partnerships, and exit optionality.",
    ],
    pdfAvailable: true,
    pdfGated: false,
    tags: ["Capital Allocation", "Cross-Border Strategy", "Corridors"],
    imageSrc: "/images/corporate/african-global-corridor.jpg",
    imageAlt: "International business leaders collaborating on cross-border strategy",
    isPlaceholder: false,
    seo: {
      title: "Capital Allocation Across the Abuja, Dubai, and London Corridor | PBO Insights",
      description:
        "Boardroom framework for cross-border governance, treasury resilience, and capital allocation across Africa, MENA, and Europe.",
    },
  },
  {
    slug: "governed-ai-enterprise-playbook",
    title:
      "From Experimentation to Governed Value: Enterprise AI & Decision Analytics",
    category: "White Paper",
    author: "Adeniyi (Felix) Olajesu (CMD)",
    authorRole: "Chief Executive Officer, Strategy & Analytics",
    publishedAt: "2026-11-04",
    readTime: "9 min read",
    excerpt:
      "Why executive teams must anchor digital and AI roadmaps in semantic data governance, unit-economic ROI, and operational accountability.",
    keyTakeaways: [
      "Start with high-frequency executive and operational decisions rather than isolated technology pilots.",
      "Establish a single semantic KPI layer across finance and operations before scaling predictive models.",
      "Pair automation investments with clear risk ownership, human-in-the-loop controls, and measurable cycle-time targets.",
    ],
    body: [
      "Across financial services, logistics, and public institutions, leadership teams have accelerated investment in digital platforms and artificial intelligence. Yet pilot fatigue remains widespread where initiatives lack clean data foundations or explicit commercial ownership.",
      "High-performing institutions invert the typical technology rollout: they begin from the P&L and service-level decisions that matter most, standardise underlying metric definitions, and build modular architectures that eliminate manual reconciliation.",
      "Our white paper details a four-stage governance model covering architecture readiness, vendor neutrality, workforce adoption, and post-deployment benefit tracking.",
    ],
    pdfAvailable: true,
    pdfGated: true,
    tags: ["Business Analytics", "Digital Transformation", "AI Governance"],
    imageSrc: "/images/corporate/african-strategy-desk.jpg",
    imageAlt: "Executive reviewing enterprise analytics and AI governance",
    isPlaceholder: false,
    seo: {
      title: "Enterprise AI & Decision Analytics Playbook | PBO Insights",
      description:
        "Executive white paper on governing enterprise data, analytics, and digital modernisation for measurable ROI.",
    },
  },
  {
    slug: "institutional-trust-in-high-growth-markets",
    title:
      "Institutionalising the Enterprise: Governance Transitions for Family & Growth Groups",
    category: "Leadership & Management",
    author: "HRN. Hon. Dr. Pastor Adebanjo Joshua Olaomi",
    authorRole: "Founder & Chairman, Board Advisory",
    publishedAt: "2026-10-21",
    readTime: "6 min read",
    excerpt:
      "Practical steps for separating ownership oversight from executive execution so growing and family-owned enterprises scale without losing agility.",
    keyTakeaways: [
      "Codify decision rights between family councils, boards, and executive committees early.",
      "Build non-family leadership credibility through transparent performance scorecards.",
      "Institutional governance lowers cost of capital and widens strategic M&A options.",
    ],
    body: [
      "Many resilient regional champions are built on the speed and conviction of a founding entrepreneur or family council. However, the operating habits that drive early success often become structural ceilings as headcount, debt facilities, and geographic footprints expand.",
      "Institutionalisation does not require bureaucracy. Done well, it clarifies decision rights, preserving entrepreneurial speed at the business-unit level while giving lenders, joint-venture partners, and next-generation leaders confidence in oversight.",
      "We examine how leading family-owned groups and mid-market enterprises structure board committees, executive succession, and commercial reporting without stalling momentum.",
    ],
    pdfAvailable: false,
    tags: ["Governance", "Family Business", "Organisational Design"],
    imageSrc: "/images/advisory-boardroom.jpg",
    imageAlt: "Executive boardroom visual for Enterprise Governance article",
    isPlaceholder: false,
    seo: {
      title: "Institutionalising the Enterprise | PBO Insights",
      description:
        "How growing and family-owned enterprises establish board governance and leadership continuity.",
    },
  },
  {
    slug: "supply-chain-resilience-corridor-report",
    title:
      "Operational Resilience in Volatile Supply Corridors: Cost, Working Capital & Continuity",
    category: "Industry Report",
    author: "Afeez Adegoke",
    authorRole: "Chief Operating Officer (ACA, CLTD, LSSBB)",
    publishedAt: "2026-10-08",
    readTime: "8 min read",
    excerpt:
      "Balancing cost efficiency with supplier diversification, inventory buffers, and procurement discipline across industrial and infrastructure sectors.",
    keyTakeaways: [
      "Single-source cost optimisation exposes operating margins to disproportionate disruption risk.",
      "Working-capital velocity improves when procurement SLAs link directly to production and cash forecasts.",
      "End-to-end value-stream visibility outperforms reactive cost cutting.",
    ],
    body: [
      "Volatility in freight corridors, energy pricing, and currency liquidity has permanently altered how COOs and procurement leaders design operating models. Purely lowest-cost sourcing strategies often conceal high working-capital and continuity risk.",
      "This industry report outlines diagnostic benchmarks for mapping critical-path supplier dependencies, redesigning inventory buffers around margin contribution, and instituting disciplined vendor tiering.",
    ],
    pdfAvailable: true,
    pdfGated: false,
    tags: ["Operations", "Supply Chain", "Working Capital"],
    imageSrc: "/images/office-abuja.jpg",
    imageAlt: "Business corridor architectural visual for Supply Chain Industry Report",
    isPlaceholder: false,
    seo: {
      title: "Operational Resilience in Volatile Supply Corridors | PBO Insights",
      description:
        "Industry report on procurement governance, working-capital discipline, and resilient operating models.",
    },
  },
  {
    slug: "esg-capital-access-emerging-markets",
    title:
      "Bankable Sustainability: Aligning ESG Governance With International Capital Requirements",
    category: "Market Analysis",
    author: "Bukola Akinyemi",
    authorRole: "Chief Marketing Officer & Head of HR",
    publishedAt: "2026-09-25",
    readTime: "6 min read",
    excerpt:
      "Moving beyond compliance checklists to build audit-ready ESG metrics that unlock institutional, green, and development finance.",
    keyTakeaways: [
      "Global lenders evaluate ESG data controls with the same rigour applied to financial statements.",
      "Focusing on sector-material indicators prevents diluted reporting and strengthens operational returns.",
      "Early alignment with ISSB frameworks reduces friction during cross-border M&A and refinancing.",
    ],
    body: [
      "For infrastructure sponsors, financial institutions, and exporters, sustainability governance has shifted from reputational narrative to capital-market prerequisite. Development finance institutions and global asset managers increasingly tie covenant pricing and facility eligibility to verifiable ESG disclosures.",
      "Our Sustainability & ESG team breaks down how boards can prioritise material indicators, establish auditable data lineage, and link energy and resource efficiency directly to operating cash flow.",
    ],
    pdfAvailable: true,
    pdfGated: false,
    tags: ["ESG", "Sustainable Finance", "ISSB"],
    imageSrc: "/images/office-london.jpg",
    imageAlt: "London financial skyline visual for ESG Market Analysis",
    isPlaceholder: false,
    seo: {
      title: "Bankable Sustainability & ESG Capital Access | PBO Insights",
      description:
        "Market analysis on aligning corporate ESG governance with global institutional capital and ISSB frameworks.",
    },
  },
];

export function getInsightBySlug(slug: string): InsightItem | undefined {
  return INSIGHTS.find((i) => i.slug === slug);
}
