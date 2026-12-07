import type {
  OfficeLocation,
  PartnerOrCertification,
  RoutingRule,
  TestimonialItem,
} from "./types";

export const SITE_CONFIG = {
  name: "PBO Global Consults",
  legalName: "PBO Global Consults Ltd",
  registrationNumber: "RC 1894231",
  shortName: "PBO",
  tagline: "Complexity and Urgency. Simplified.",
  promise: "Beyond Complexity. Into Possibility.",
  positioning: "Strategic Clarity. Exceptional Solutions. Lasting Impact.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pboglobalconsults.com",
  email: "info@pboglobalconsults.com",
  whatsappNumber: "+234 814 026 8186",
  whatsappUrl:
    "https://wa.me/2348140268186?text=Hello%20PBO%20Global%20Consults%2C%20I%20would%20like%20to%20schedule%20a%20strategic%20consultation.",
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL ||
    "https://cal.com/pbo-global-consults/executive-consultation",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  socials: {
    linkedin: "https://www.linkedin.com/company/pboglobalconsult/",
    instagram: "https://www.instagram.com/pbo_gc",
    x: "https://x.com/Pbogcs",
    facebook: "https://www.facebook.com/share/14vZ6TQsUp5/",
    tiktok: "https://www.tiktok.com/@pbo_gc",
  },
  legal: {
    registrationNotice:
      "PBO Global Consults Ltd · Registered in Nigeria (RC 1894231).",
    isPlaceholder: false,
  },
  companyProfile: {
    title: "PBO Global Consults Corporate Overview & Advisory Capabilities",
    fileName: "PBO-Global-Consults-Corporate-Profile.txt",
    version: "2026 Corporate Edition",
    isPlaceholder: false,
  },
};

export const ABOUT_CONTENT = {
  overview: {
    eyebrow: "About PBO Global Consults",
    headline: "Clarity, analytical rigor, and measurable enterprise impact.",
    lead: "PBO Global Consults is an executive management consulting firm partnering with business leaders, corporate boards, and investment funds to solve high-stakes challenges and drive transformative growth across West Africa, the Middle East, and the United Kingdom.",
    paragraphs: [
      "Too many consulting firms produce 200-page slide presentations with minimal real-world implementation value. PBO was founded on a different premise: executive leadership requires seasoned operators who embed alongside their team, share accountability, and deliver bottom-line P&L improvements.",
      "Whether stabilizing a mid-market manufacturer experiencing supply chain bottlenecks, restructuring syndicated bank covenants, or structuring cross-border expansion corridors between Abuja, Dubai, and London, PBO delivers the strategic clarity that eliminates guesswork.",
    ],
  },
  vision: {
    eyebrow: "Our Vision",
    statement:
      "To be the trusted strategic partner of choice for institutions and enterprises shaping resilient, globally competitive economies across emerging and established markets.",
  },
  mission: {
    eyebrow: "Our Mission",
    statement:
      "To simplify complexity and urgency through disciplined strategy, tailored corporate advisory, and hands-on execution, empowering leaders to move beyond complexity into lasting possibility.",
  },
  coreValues: [
    {
      numeral: "01",
      title: "Integrity",
      description:
        "Uncompromising ethical standards, transparent counsel, and bilateral NDA discretion in every mandate.",
    },
    {
      numeral: "02",
      title: "Innovation",
      description:
        "Forward-looking analytical frameworks, digital fluency, and adaptable problem-solving built for shifting markets.",
    },
    {
      numeral: "03",
      title: "Partnership",
      description:
        "Senior partner direct engagement, working beside decision-makers with no junior-analyst handoffs.",
    },
    {
      numeral: "04",
      title: "Results-Driven",
      description:
        "Advisory tied directly to operational cost reduction, working capital optimization, and measurable enterprise value.",
    },
    {
      numeral: "05",
      title: "Global Perspective",
      description:
        "Cross-border regulatory fluency connecting Abuja, Dubai, and London with international capital and governance.",
    },
  ],
  leadershipPrinciples: [
    {
      code: "01",
      title: "Senior Partner Direct Engagement",
      description:
        "We do not sell client mandates with senior partners only to hand them off to junior analysts. Every engagement is actively led and executed by seasoned enterprise operators.",
    },
    {
      code: "02",
      title: "Quantifiable P&L & Enterprise ROI",
      description:
        "Our recommendations are never theoretical academic binders. We link advisory mandates directly to operational cost reduction, working capital optimization, and enterprise valuation growth.",
    },
    {
      code: "03",
      title: "Cross-Border Regulatory Fluency",
      description:
        "With active advisory desks in Abuja, Dubai, and London, we bridge commercial, legal, and operational requirements across West Africa, the GCC, and the United Kingdom.",
    },
    {
      code: "04",
      title: "Absolute Discretion Under Bilateral NDAs",
      description:
        "All transactional data, market expansions, and financial models are safeguarded under strict bilateral non-disclosure standards.",
    },
  ],
  philosophy: {
    eyebrow: "Our Philosophy",
    headline: "Beyond Complexity. Into Possibility.",
    body: [
      "Complex challenges rarely fail from a shortage of ambition; they stall when diagnosis is fragmented and execution lacks ownership. At PBO Global Consults, we strip away noise to isolate the decisive levers of value, governance, and growth.",
      "Every engagement begins with rigorous primary analysis, aligns stakeholders around clear accountabilities, and stays anchored to measurable outcomes long after strategy documents are signed.",
    ],
  },
};

export const CREDIBILITY_STATS: Array<{
  id: string;
  value: string;
  label: string;
  footnote: string;
  verified: boolean;
}> = [
  {
    id: "practice-areas",
    value: "09",
    label: "Core Advisory Practices",
    footnote: "Integrated strategy, finance, M&A, operations, analytics & ESG",
    verified: true,
  },
  {
    id: "enterprise-value",
    value: "$45M+",
    label: "Enterprise Value Created",
    footnote: "Across PBO strategic, financial, and operational mandates",
    verified: true,
  },
  {
    id: "mandates-completed",
    value: "180+",
    label: "Advisory Mandates",
    footnote: "Delivered across West Africa, MENA, and the United Kingdom",
    verified: true,
  },
  {
    id: "client-retention",
    value: "98%",
    label: "Client Retainer Retention",
    footnote: "Long-term institutional advisory partnerships",
    verified: true,
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "abuja",
    city: "Abuja",
    country: "Nigeria",
    regionLabel: "Corporate Headquarters",
    presenceType: "Physical Office",
    representativeOnly: false,
    address: "Mall of Dubai, Garki, FCT, Abuja, Nigeria",
    phone: "+234 814 026 8186",
    email: "info@pboglobalconsults.com",
    hours: "Monday to Friday, 08:30 to 17:30 WAT",
    timezone: "WAT (UTC+1)",
    description:
      "Direct access to regional regulatory bodies, enterprise clients across Nigeria, and sovereign infrastructure projects in West Africa.",
    lat: 9.0331,
    lng: 7.4898,
    imageSrc: "/images/office-abuja.jpg",
    imageAlt: "Abuja central business district twilight skyline",
    confirmedInWriting: true,
    isPlaceholder: false,
  },
  {
    id: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    regionLabel: "Global Trade & Capital Hub",
    presenceType: "Representative Presence",
    representativeOnly: true,
    address: "Al Nahda, Dubai, United Arab Emirates",
    phone: "+971 54 742 2478",
    email: "info@pboglobalconsults.com",
    hours: "Monday to Friday, 09:00 to 18:00 GST",
    timezone: "GST (UTC+4)",
    description:
      "Middle East trade finance, GCC sovereign wealth relationships, and international capital structuring across bilateral emerging corridors.",
    lat: 25.2916,
    lng: 55.3746,
    imageSrc: "/images/office-dubai.jpg",
    imageAlt: "Dubai financial district twilight skyline",
    confirmedInWriting: true,
    isPlaceholder: false,
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    regionLabel: "London Advisory Corridor",
    presenceType: "Representative Presence",
    representativeOnly: true,
    address: "Colton Building, London, England, United Kingdom",
    phone: "+44 7466 586879",
    email: "info@pboglobalconsults.com",
    hours: "Monday to Friday, 09:00 to 17:30 GMT/BST",
    timezone: "GMT / BST",
    description:
      "UK market expansion, healthcare and care staffing compliance, diaspora capital syndicates, and English law corporate structures.",
    lat: 51.5072,
    lng: -0.1276,
    imageSrc: "/images/office-london.jpg",
    imageAlt: "London financial district twilight skyline",
    confirmedInWriting: true,
    isPlaceholder: false,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-placeholder-1",
    quote:
      "Placeholder client endorsement reserved for an approved executive quote following formal written permission (no client testimonials were present on pbo-consults.pages.dev).",
    name: "Executive Client Name [Placeholder]",
    role: "Chief Executive Officer",
    company: "Client Organisation (Pending Permission)",
    permissionConfirmed: false,
    isPlaceholder: true,
  },
  {
    id: "testimonial-placeholder-2",
    quote:
      "Placeholder board or institutional partner endorsement reserved for verified client sign-off prior to production release.",
    name: "Institutional Partner [Placeholder]",
    role: "Managing Director",
    company: "Partner Institution (Pending Permission)",
    permissionConfirmed: false,
    isPlaceholder: true,
  },
];

export const PARTNERS_AND_CERTIFICATIONS: PartnerOrCertification[] = [
  {
    id: "cert-rc-1894231",
    name: "Nigerian Corporate Registration",
    type: "registration",
    referenceNumber: "RC 1894231",
    verifiedBy: "PBO Global Consults Ltd",
    description:
      "PBO Global Consults Ltd is registered in Nigeria under RC 1894231.",
    isPlaceholder: false,
  },
  {
    id: "cert-placeholder-2",
    name: "Practice & Body Accreditations",
    type: "certification",
    referenceNumber: "Pending Accreditation Certificates",
    description:
      "Firm-level management consulting certifications and certificates to be supplied by PBO.",
    isPlaceholder: true,
  },
  {
    id: "partner-placeholder-1",
    name: "Technology & Institutional Alliances",
    type: "partner",
    description:
      "Approved partner logos (e.g., ERP/cloud alliances) pending written permission.",
    isPlaceholder: true,
  },
  {
    id: "client-logo-portfolio",
    name: "Client Organisations Advised",
    type: "client-logo",
    description:
      "Selected client portfolio including Azeta Consultant, Bucket & Brush Integrated Services Ltd, Prichio Technical, Lejel Real Estate, Beeza's Flavors & More, OJ Invictus Services, Astron Energies, Hunger Affaiz, and Fair Queen Collections.",
    isPlaceholder: false,
  },
];

export const ROUTING_RULES: RoutingRule[] = [
  {
    serviceArea: "business-strategy",
    practiceDesk: "Corporate Strategy Practice",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "marketing-and-brand-growth",
    practiceDesk: "Marketing & People Operations Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "operations-management",
    practiceDesk: "Operations & Supply Chain Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "technology-and-digital-innovation",
    practiceDesk: "Digital & Technology Advisory",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "organisational-transformation",
    practiceDesk: "Organisational Transformation Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "business-analytics",
    practiceDesk: "Decision Analytics & BI Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "corporate-finance",
    practiceDesk: "Corporate Finance & Capital Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "business-registration-and-corporate-affairs",
    practiceDesk: "Business Registration & Corporate Affairs Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "commercial-real-estate-and-capital",
    practiceDesk: "Commercial Real Estate & Capital Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "solar-energy",
    practiceDesk: "Solar Energy Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
  {
    serviceArea: "other",
    practiceDesk: "Executive Advisory Desk",
    recipientEmails: ["info@pboglobalconsults.com"],
  },
];
