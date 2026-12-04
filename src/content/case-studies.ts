import type { CaseStudyItem } from "./types";

/**
 * Case studies sourced from PBO Global Consults' published engagement portfolio
 * with verification metadata matching PRD CS-3.
 */
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "enterprise-logistics-overhaul-27-percent-waste-reduction",
    title:
      "Advancing an Enterprise Logistics Overhaul While Slashing 27% Operating Waste",
    sector: "Manufacturing & Distribution",
    region: "West Africa & UK Corridor",
    serviceSlugs: ["operations-management", "business-strategy"],
    clientName: "Regional Manufacturing & Distribution Conglomerate (Confidential)",
    anonymised: true,
    summary:
      "Re-engineered fulfillment workflows and renegotiated 18 primary supplier agreements in under six months, unlocking $1.4M in recurring annual operational savings.",
    background:
      "A fast-growing manufacturing and distribution conglomerate planned to scale regional operations across West Africa and the United Kingdom while stabilizing fulfillment reliability.",
    challenge:
      "Severe warehousing bottlenecks, 34% delivery delays, and spiraling logistics vendor overhead eroded operating margins and constrained expansion.",
    intervention:
      "PBO deployed senior partner-led operations specialists to audit fulfillment workflows, baseline vendor SLAs, and run rapid 90-day operational benchmarks.",
    strategy:
      "Re-engineered end-to-end warehouse and dispatch processes and renegotiated 18 primary supplier contracts under unified performance scorecards in under six months.",
    results: [
      {
        label: "Recurring Annual Operational Savings",
        value: "$1.4M",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Fulfillment Turnaround Acceleration",
        value: "48%",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Operating Waste Slashed",
        value: "27%",
        source: "PBO Engagement Audit Record",
      },
    ],
    impact:
      "Delivered 100% on-schedule implementation with top-quartile process waste reduction and resilient multi-vendor procurement corridors.",
    imageSrc: "/images/corporate/african-team-collaboration.jpg",
    imageAlt: "PBO operations advisory team reviewing logistics workflows",
    verifiedBy: "Afeez Adegoke, COO (ACA, CLTD, LSSBB)",
    verifiedDate: "2026-11-28",
    status: "published",
    isPlaceholder: false,
  },
  {
    slug: "debt-covenant-restructuring-commercial-liquidity",
    title:
      "Restructuring $6.8M in Debt Covenants to Unlock Commercial Infrastructure Liquidity",
    sector: "Commercial Real Estate & Capital",
    region: "West Africa",
    serviceSlugs: ["corporate-finance", "business-strategy"],
    clientName: "Commercial Real Estate Group (Confidential)",
    anonymised: true,
    summary:
      "Restructured $6.8M in expensive short-term debt into a sustainable medium-term facility, reducing blended debt service interest by 450 basis points.",
    background:
      "A commercial real estate group was constrained by expensive short-term credit facilities during an active commercial development cycle.",
    challenge:
      "High-interest short-term debt covenants choked working capital and threatened construction schedules during peak capital deployment.",
    intervention:
      "PBO's Corporate Finance desk stepped in to construct a rolling 13-week cash flow and liquidity stress-test model for lender negotiations.",
    strategy:
      "Restructured credit facilities into a sustainable medium-term facility, negotiated syndicated refinancing terms, and embedded rolling 13-week liquidity reporting into executive board packs.",
    results: [
      {
        label: "Debt Restructured",
        value: "$6.8M",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Blended Interest Reduction",
        value: "450 bps",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Rolling Liquidity Model",
        value: "13-Week",
        source: "PBO Engagement Audit Record",
      },
    ],
    impact:
      "Unlocked commercial infrastructure liquidity, stabilized construction funding, and institutionalized board-level treasury visibility.",
    imageSrc: "/images/corporate/african-finance-director.jpg",
    imageAlt: "Corporate finance director reviewing liquidity models",
    verifiedBy: "Toluwani Akinsande, CFO",
    verifiedDate: "2026-11-28",
    status: "published",
    isPlaceholder: false,
  },
  {
    slug: "cross-border-fintech-onboarding-velocity",
    title:
      "Scaling a Cross-Border Fintech Platform with 65% Higher User Onboarding Velocity",
    sector: "Fintech & Cross-Border Payments",
    region: "Nigeria & UK Diaspora Corridor",
    serviceSlugs: ["technology-and-digital-innovation", "business-analytics"],
    clientName: "Cross-Border Fintech Platform (Confidential)",
    anonymised: true,
    summary:
      "Architected an automated KYC verification pipeline that cut onboarding from 48 hours to under 4 minutes and supported 3.2x user base growth.",
    background:
      "A cross-border fintech platform experiencing surging transaction volume needed to scale reliably into the UK diaspora market.",
    challenge:
      "Manual KYC compliance reviews created severe customer backlogs and a 42% onboarding funnel drop-off.",
    intervention:
      "PBO technology and compliance architects mapped legacy bottlenecks and designed an automated, dual-jurisdiction verification pipeline.",
    strategy:
      "Replaced manual compliance queues with automated KYC orchestration and real-time funnel telemetry aligned to both UK and Nigerian regulatory standards.",
    results: [
      {
        label: "User Base Growth (9 Months)",
        value: "3.2x",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Onboarding Cycle Time",
        value: "<4 min",
        source: "Reduced from 48 hours",
      },
      {
        label: "Regulatory Audit Pass",
        value: "100%",
        source: "UK and Nigerian regulatory standards",
      },
    ],
    impact:
      "Eliminated onboarding abandonment bottlenecks and unlocked scalable diaspora payment acquisition without compromising compliance.",
    imageSrc: "/images/corporate/african-strategy-desk.jpg",
    imageAlt: "Technology and analytics advisor evaluating digital platform architecture",
    verifiedBy: "Adeniyi (Felix) Olajesu (CMD), CEO",
    verifiedDate: "2026-11-28",
    status: "published",
    isPlaceholder: false,
  },
  {
    slug: "uk-healthcare-staffing-corridor-compliance",
    title:
      "Architecting a UK Healthcare & Care Staffing Corridor with Zero Compliance Infractions",
    sector: "Healthcare & Care Staffing",
    region: "West Africa and United Kingdom Corridor",
    serviceSlugs: [
      "organisational-transformation",
      "business-strategy",
      "operations-management",
    ],
    clientName: "West African Healthcare Consortium (Confidential)",
    anonymised: true,
    summary:
      "Established a compliant international staffing corridor deploying over 120 accredited healthcare practitioners under UK Home Office sponsorship standards.",
    background:
      "A West African healthcare consortium sought to establish a regulated international staffing corridor supplying accredited clinical personnel to UK care providers.",
    challenge:
      "Navigating stringent UK Home Office sponsor license rules, visa protocols, bilateral payroll structures, and clinical credential verification.",
    intervention:
      "PBO's Abuja and London Advisory Corridors coordinated legal corporate structuring, Home Office sponsorship readiness, and bilateral compliance workflows.",
    strategy:
      "Built end-to-end credential verification SOPs, bilateral payroll and legal advisory infrastructure, and audit-ready sponsor compliance controls.",
    results: [
      {
        label: "Regulatory Audit Citations",
        value: "0",
        source: "Bi-annual regulatory reviews",
      },
      {
        label: "Practitioners Deployed",
        value: "120+",
        source: "PBO Engagement Audit Record",
      },
      {
        label: "Audit Compliance Rate",
        value: "100%",
        source: "PBO Engagement Audit Record",
      },
    ],
    impact:
      "Created a repeatable, fully compliant West Africa and UK healthcare staffing corridor supporting sustainable international workforce mobility.",
    imageSrc: "/images/corporate/african-healthcare-director.jpg",
    imageAlt: "Healthcare corridor leadership reviewing UK compliance governance",
    verifiedBy: "HRN. Hon. Dr. Pastor Adebanjo Joshua Olaomi, Chairman",
    verifiedDate: "2026-11-28",
    status: "published",
    isPlaceholder: false,
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
