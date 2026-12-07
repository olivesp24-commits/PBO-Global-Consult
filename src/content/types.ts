export type ServiceSlug =
  | "business-strategy"
  | "marketing-and-brand-growth"
  | "operations-management"
  | "technology-and-digital-innovation"
  | "organisational-transformation"
  | "business-analytics"
  | "corporate-finance"
  | "business-registration-and-corporate-affairs"
  | "commercial-real-estate-and-capital"
  | "solar-energy";

export interface SeoMeta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  numeral: string;
  slug: ServiceSlug;
  title: string;
  shortSummary: string;
  overview: string;
  offerings: string[];
  problemsSolved: string[];
  benefits: string[];
  process: ProcessStep[];
  heroImageSrc: string;
  relatedCaseStudySlugs: string[];
  relatedInsightSlugs: string[];
  seo: SeoMeta;
}

export interface AudienceSegment {
  slug: string;
  name: string;
  iconName:
    | "Landmark"
    | "TrendingUp"
    | "Users"
    | "Globe"
    | "Building2"
    | "Briefcase"
    | "Compass";
  headline: string;
  challenges: string[];
  valueWeBring: string;
  relatedServiceSlugs: ServiceSlug[];
  ctaLabel: string;
}

export interface LeaderProfile {
  slug: string;
  name: string;
  role: string;
  qualifications: string[];
  experienceSummary: string;
  fullBio: string[];
  linkedinUrl?: string;
  photoSrc?: string;
  photoAlt: string;
  order: number;
  isPlaceholder: boolean;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  source: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  sector: string;
  region: string;
  serviceSlugs: ServiceSlug[];
  clientName?: string;
  anonymised: boolean;
  summary: string;
  background: string;
  challenge: string;
  intervention: string;
  strategy: string;
  results: CaseStudyMetric[];
  impact: string;
  imageSrc: string;
  imageAlt: string;
  /** PRD CS-3: Mandatory verification metadata. Unverified studies remain marked as draft placeholders. */
  verifiedBy?: string;
  verifiedDate?: string;
  status: "published" | "placeholder-awaiting-verification";
  isPlaceholder: boolean;
}

export type InsightCategory =
  | "Corporate Strategy"
  | "Business & Investment"
  | "Leadership & Management"
  | "Industry Report"
  | "Market Analysis"
  | "White Paper"
  | "Quarterly Outlook";

export interface InsightItem {
  slug: string;
  title: string;
  category: InsightCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  body: string[];
  keyTakeaways: string[];
  pdfAvailable: boolean;
  pdfGated?: boolean;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
  isPlaceholder: boolean;
  seo: SeoMeta;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  permissionConfirmed: boolean;
  isPlaceholder: boolean;
}

export interface PartnerOrCertification {
  id: string;
  name: string;
  type: "client-logo" | "partner" | "certification" | "registration";
  referenceNumber?: string;
  verifiedBy?: string;
  description?: string;
  isPlaceholder: boolean;
}

export interface OfficeLocation {
  id: "abuja" | "dubai" | "london";
  city: string;
  country: string;
  regionLabel: string;
  presenceType: "Physical Office" | "Representative Presence" | "To Be Confirmed";
  representativeOnly: boolean;
  address: string;
  phone: string;
  email: string;
  hours: string;
  timezone: string;
  description: string;
  lat: number;
  lng: number;
  imageSrc: string;
  imageAlt: string;
  confirmedInWriting: boolean;
  isPlaceholder: boolean;
}

export interface RoutingRule {
  serviceArea: ServiceSlug | "other";
  officeId?: OfficeLocation["id"];
  practiceDesk: string;
  recipientEmails: string[];
}
