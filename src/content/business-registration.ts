export interface RegistrationServiceGroup {
  code: string;
  title: string;
  anchorId: string;
  items: {
    numeral: string;
    title: string;
    description: string;
  }[];
}

export const BUSINESS_REGISTRATION_CONTENT = {
  heroSubtitle:
    "From Business Formation to Corporate Compliance. Establishing Businesses. Building Credibility. Supporting Growth.",
  introBanner: {
    paragraphs: [
      "We help entrepreneurs, investors, business owners and institutions establish, register and maintain their business entities in Nigeria through professional Corporate Affairs Commission (CAC) registration and corporate secretarial support.",
      "From company incorporation and business name registration to statutory filings, corporate amendments, annual returns and post-incorporation services, PBO Global Consults provides structured guidance throughout the business registration and compliance lifecycle.",
      "Whether you are launching a new venture, formalising an existing business, restructuring your corporate identity or maintaining an established organisation, we help you navigate the requirements with clarity, accuracy and confidence.",
    ],
    motto: "Complexity and Urgency. Simplified.",
  },
  practiceOverview: {
    eyebrow: "01. Practice Overview",
    headline: "Establishing the Right Structure. Building a Compliant Business.",
    paragraphs: [
      "A properly registered business provides an important foundation for credibility, commercial relationships and long-term growth.",
      "In Nigeria, business registration and corporate record administration are regulated by the Corporate Affairs Commission (CAC) under the Companies and Allied Matters Act (CAMA) and applicable regulations.",
      "Choosing the right legal structure, preparing accurate registration documents and maintaining statutory records are important responsibilities for every business owner and organisation.",
      "However, navigating registration requirements, corporate amendments, statutory filings and ongoing compliance can become complicated without appropriate guidance.",
      "PBO Global Consults supports clients through the full business registration and corporate affairs process. We help clients determine suitable business structures, prepare registration information, coordinate CAC applications, manage post-incorporation filings and maintain corporate records.",
      "Our service extends beyond obtaining a certificate. We focus on helping businesses establish the appropriate legal identity, maintain accurate corporate information and remain attentive to their statutory obligations as they grow.",
      "From start-ups and small businesses to established companies, family enterprises, professional organisations and non-profit institutions, we provide practical support throughout the corporate lifecycle.",
    ],
  },
  whatWeOffer: {
    eyebrow: "02. What We Offer",
    headline: "Core Deliverables & Capabilities",
    intro:
      "Our services cover business formation, CAC registration, post-incorporation administration and ongoing corporate compliance.",
    imageSrc: "/images/services/business-registration-incorporation.jpg",
    imageAlt:
      "Entrepreneurs and corporate advisors completing company incorporation documentation",
    groups: [
      {
        code: "A",
        title: "Business Formation & CAC Registration",
        anchorId: "group-a",
        items: [
          {
            numeral: "01",
            title: "Private Limited Liability Company Registration (Ltd)",
            description:
              "Registration of private companies limited by shares for entrepreneurs, start-ups, SMEs, family businesses and commercial enterprises seeking a recognised corporate structure.",
          },
          {
            numeral: "02",
            title: "Public Limited Company Registration (Plc)",
            description:
              "Advisory and registration support for businesses establishing public limited companies, subject to applicable statutory and regulatory requirements.",
          },
          {
            numeral: "03",
            title: "Company Limited by Guarantee",
            description:
              "Registration support for eligible organisations established for purposes such as promoting education, charitable activities, social development and other non-profit objectives, subject to CAC consent and applicable requirements.",
          },
          {
            numeral: "04",
            title: "Unlimited Company Registration",
            description:
              "Guidance and registration support for businesses considering an unlimited company structure under the applicable provisions of CAMA.",
          },
          {
            numeral: "05",
            title: "Business Name Registration (Enterprise)",
            description:
              "Registration of sole proprietorships and partnerships for individuals and business owners seeking formal recognition of their trading names.",
          },
          {
            numeral: "06",
            title: "Incorporated Trustees Registration",
            description:
              "Registration support for associations, foundations, religious organisations, professional bodies, community organisations, non-governmental organisations and other eligible associations.",
          },
          {
            numeral: "07",
            title: "Limited Liability Partnership (LLP) Registration",
            description:
              "Registration support for professional and commercial partnerships seeking a separate legal identity and limited liability structure, subject to applicable requirements.",
          },
          {
            numeral: "08",
            title: "Limited Partnership (LP) Registration",
            description:
              "Support for establishing limited partnerships with the appropriate general and limited partner arrangements under Nigerian law.",
          },
          {
            numeral: "09",
            title: "Foreign Participation & Corporate Establishment Advisory",
            description:
              "Guidance for foreign investors and businesses seeking to establish or participate in Nigerian companies, including consideration of corporate structure, shareholding and applicable regulatory requirements.",
          },
          {
            numeral: "10",
            title: "Business Name Search, Availability & Reservation",
            description:
              "Conducting preliminary name searches, advising on naming requirements and coordinating name reservation applications through the CAC registration platform.",
          },
          {
            numeral: "11",
            title: "Company Name Reservation & Restricted Name Applications",
            description:
              "Supporting name reservation and applicable consent processes for proposed corporate names, including names subject to CAC restrictions or special approval.",
          },
          {
            numeral: "12",
            title: "Company Conversion & Re-registration",
            description:
              "Advisory and filing coordination for eligible changes in corporate status, including conversion and re-registration applications where permitted under CAMA.",
          },
        ],
      },
      {
        code: "B",
        title: "Post-Incorporation & Company Secretarial Services",
        anchorId: "group-b",
        items: [
          {
            numeral: "13",
            title: "Change of Company Name",
            description:
              "Preparing and coordinating applications for changes to an existing company's registered name, subject to required approvals and documentation.",
          },
          {
            numeral: "14",
            title: "Change of Registered Office or Head Office Address",
            description:
              "Updating the company's registered address and other applicable corporate address records with CAC.",
          },
          {
            numeral: "15",
            title: "Appointment, Resignation & Change of Directors",
            description:
              "Filing notices relating to the appointment, resignation, removal and changes in particulars of company directors.",
          },
          {
            numeral: "16",
            title: "Shareholder & Shareholding Changes",
            description:
              "Supporting corporate filings relating to changes in shareholder particulars, shareholding records and applicable ownership updates.",
          },
          {
            numeral: "17",
            title: "Share Allotment & Return of Allotment",
            description:
              "Coordinating filings for new share issues, allotments and other changes to issued share capital.",
          },
          {
            numeral: "18",
            title: "Share Transfer, Transmission & Other Share Transactions",
            description:
              "Supporting the relevant corporate documentation and CAC filings for share transfers, transmission, surrender and other applicable share transactions.",
          },
          {
            numeral: "19",
            title: "Increase & Reduction of Share Capital",
            description:
              "Coordinating applications and statutory filings for changes in a company's issued share capital, subject to applicable legal requirements.",
          },
          {
            numeral: "20",
            title: "Amendment of Memorandum & Articles of Association",
            description:
              "Supporting amendments to constitutional documents to reflect approved changes in company objectives, governance arrangements and corporate structure.",
          },
          {
            numeral: "21",
            title: "Appointment & Change of Company Secretary",
            description:
              "Preparing and coordinating statutory notifications relating to the appointment, resignation or change of company secretary and relevant particulars.",
          },
          {
            numeral: "22",
            title: "Persons with Significant Control (PSC) Filings",
            description:
              "Supporting the identification, disclosure and updating of persons with significant control in accordance with applicable beneficial ownership transparency requirements.",
          },
          {
            numeral: "23",
            title: "Change of Financial Year-End",
            description:
              "Coordinating notifications and filings relating to changes in a company's financial year-end, where applicable.",
          },
          {
            numeral: "24",
            title: "Registration of Charges, Mortgages & Debentures",
            description:
              "Supporting the registration of relevant charges, mortgages, debentures and other registrable security interests created by a company.",
          },
          {
            numeral: "25",
            title: "Satisfaction, Release & Variation of Charges",
            description:
              "Coordinating filings relating to the satisfaction, release, upstamping or variation of registered charges and other applicable security arrangements.",
          },
          {
            numeral: "26",
            title: "Corporate Resolutions & Statutory Documentation",
            description:
              "Preparing or coordinating relevant corporate resolutions, notices, minutes and supporting documents required for applicable CAC filings, subject to appropriate professional review.",
          },
          {
            numeral: "27",
            title: "Merger, Restructuring & Corporate Conversion Filings",
            description:
              "Supporting eligible corporate filings associated with mergers, restructuring, conversion and other changes in corporate status.",
          },
          {
            numeral: "28",
            title: "Company Dissolution & Winding-Up Support",
            description:
              "Providing administrative and filing coordination for eligible company dissolution and winding-up processes, subject to the applicable statutory procedures and professional requirements.",
          },
        ],
      },
      {
        code: "C",
        title: "Business Name Post-Registration Services",
        anchorId: "group-c",
        items: [
          {
            numeral: "29",
            title: "Change of Registered Business Name",
            description:
              "Supporting applications to change an existing registered business name, subject to CAC requirements.",
          },
          {
            numeral: "30",
            title: "Change of Business Address or Branch Details",
            description:
              "Updating the principal place of business and applicable branch address records.",
          },
          {
            numeral: "31",
            title: "Change of Business Objects or Nature of Business",
            description:
              "Coordinating filings to update the registered nature, objects or activities of a business where applicable.",
          },
          {
            numeral: "32",
            title: "Change of Proprietor or Partner Particulars",
            description:
              "Supporting corrections and updates to registered proprietor and partner information.",
          },
          {
            numeral: "33",
            title: "Addition or Removal of Business Partners",
            description:
              "Coordinating the relevant applications and records for changes in business partnership arrangements.",
          },
          {
            numeral: "34",
            title: "Business Name Annual Returns",
            description:
              "Supporting annual return filings and related compliance requirements for registered business names.",
          },
          {
            numeral: "35",
            title: "Business Name Cessation",
            description:
              "Coordinating the appropriate CAC notification and filing process when a registered business ceases operations.",
          },
        ],
      },
      {
        code: "D",
        title: "Incorporated Trustees & Non-Profit Corporate Services",
        anchorId: "group-d",
        items: [
          {
            numeral: "36",
            title: "Change of Incorporated Trustees' Name",
            description:
              "Supporting applications for changes to the registered name of an incorporated trustee organisation.",
          },
          {
            numeral: "37",
            title: "Appointment, Replacement & Removal of Trustees",
            description:
              "Preparing and coordinating applications relating to the appointment, replacement, removal and changes in trustee particulars.",
          },
          {
            numeral: "38",
            title: "Amendment of Constitution",
            description:
              "Supporting approved amendments to an organisation's constitution and related CAC filing requirements.",
          },
          {
            numeral: "39",
            title: "Change of Objectives",
            description:
              "Coordinating applications to update the registered objectives of an incorporated trustee organisation, subject to applicable approval requirements.",
          },
          {
            numeral: "40",
            title: "Change of Chairman or Secretary",
            description:
              "Updating the relevant corporate records following changes in the organisation's chairman, secretary or other applicable officers.",
          },
          {
            numeral: "41",
            title: "Incorporated Trustees Annual Returns",
            description:
              "Supporting statutory annual return filings and applicable reporting requirements.",
          },
          {
            numeral: "42",
            title: "Bi-Annual Statement of Affairs",
            description:
              "Coordinating the preparation and filing of applicable statements of affairs for incorporated trustees.",
          },
          {
            numeral: "43",
            title: "Merger of Associations",
            description:
              "Supporting the corporate filing process for eligible mergers between associations.",
          },
          {
            numeral: "44",
            title: "Dissolution of Incorporated Trustees",
            description:
              "Coordinating the relevant documentation and application process for the dissolution of an incorporated trustee organisation.",
          },
        ],
      },
      {
        code: "E",
        title: "Corporate Records, Verification & Compliance Support",
        anchorId: "group-e",
        items: [
          {
            numeral: "45",
            title: "CAC Status Report & Company Verification",
            description:
              "Obtaining and reviewing available CAC registration information and status records to support business verification, due diligence and corporate transactions.",
          },
          {
            numeral: "46",
            title: "Certified True Copies (CTC) & Certified Extracts",
            description:
              "Coordinating requests for certified copies of certificates, registration information and other eligible corporate documents.",
          },
          {
            numeral: "47",
            title: "Correction of Errors in CAC Records",
            description:
              "Supporting applications to correct eligible errors, inconsistencies and inaccuracies in registration records and corporate documents.",
          },
          {
            numeral: "48",
            title: "Annual Returns & Statutory Filing Management",
            description:
              "Helping organisations monitor and coordinate annual return filings and other applicable statutory submissions.",
          },
          {
            numeral: "49",
            title: "Corporate Compliance Health Checks",
            description:
              "Reviewing available corporate records to identify missing filings, outdated particulars, incomplete statutory documentation and potential compliance gaps.",
          },
          {
            numeral: "50",
            title: "Letter of Good Standing & Related Corporate Records",
            description:
              "Supporting applications for relevant CAC-issued status documentation and other available corporate records, subject to eligibility and CAC requirements.",
          },
          {
            numeral: "51",
            title: "CAC Search Reports & Due Diligence Support",
            description:
              "Coordinating available registry searches and corporate information requests to support transactions, partnerships, investment assessments and verification exercises.",
          },
          {
            numeral: "52",
            title: "Corporate Records Management",
            description:
              "Helping businesses organise and maintain registration documents, statutory records, resolutions, filing acknowledgements and other essential corporate information.",
          },
        ],
      },
    ] satisfies RegistrationServiceGroup[],
  },
  problemsSolved: {
    eyebrow: "03. Problems We Solve",
    headline: "When Registration and Corporate Compliance Become Complicated.",
    intro:
      "Business owners and organisations frequently encounter administrative and regulatory challenges that delay their operations or create unnecessary uncertainty.",
    leadIn: "We help address challenges such as:",
    items: [
      "Difficulty choosing the appropriate business structure.",
      "Rejected or queried CAC registration applications.",
      "Unavailable or unsuitable proposed business names.",
      "Incomplete incorporation documents and inaccurate company information.",
      "Delays arising from errors in registration submissions.",
      "Failure to update directors, shareholders or company addresses.",
      "Outstanding annual returns and incomplete statutory records.",
      "Unreported changes in beneficial ownership or persons with significant control.",
      "Inadequate documentation for corporate transactions and due diligence.",
      "Difficulty amending company constitutional documents.",
      "Challenges registering changes in share capital or ownership.",
      "Uncertainty about the statutory requirements for incorporated trustees.",
      "Incomplete corporate records affecting banking, contracting and investment processes.",
      "Difficulty maintaining accurate corporate information as a business expands.",
    ],
    closing:
      "Our approach helps clients understand the applicable requirements, prepare the necessary information and coordinate the appropriate registration or filing process.",
  },
  clientBenefits: {
    eyebrow: "04. Client Benefits",
    headline:
      "Proper Registration. Accurate Records. Greater Corporate Confidence.",
    intro:
      "Our Business Registration & Corporate Affairs services are designed to help clients establish a credible corporate identity and maintain better control over their statutory records.",
    imageSrc: "/images/services/business-registration-compliance-1.jpg",
    imageAlt:
      "Corporate compliance executive reviewing governance and statutory checklist documents",
    items: [
      {
        title: "A Recognised Legal Business Identity",
        description:
          "Establish the appropriate registered business or organisational structure through the relevant CAC process.",
      },
      {
        title: "Professional Registration Support",
        description:
          "Receive structured guidance on documentation, registration requirements, application preparation and filing coordination.",
      },
      {
        title: "Accurate Corporate Records",
        description:
          "Improve the accuracy and consistency of registered business information, ownership records and statutory particulars.",
      },
      {
        title: "Improved Business Credibility",
        description:
          "Strengthen corporate credibility when engaging customers, suppliers, financial institutions, investors and business partners.",
      },
      {
        title: "Ongoing Compliance Support",
        description:
          "Maintain greater awareness of annual returns, statutory changes and other applicable corporate filing obligations.",
      },
      {
        title: "Better Corporate Governance",
        description:
          "Support stronger documentation, accountability and record-keeping through appropriate corporate administration.",
      },
      {
        title: "Greater Transaction Readiness",
        description:
          "Improve the organisation of corporate records for banking, contracts, investment discussions, due diligence and other commercial requirements.",
      },
      {
        title: "Support Through Every Stage of Growth",
        description:
          "Access registration and corporate administration support as your business evolves, restructures, expands or changes ownership.",
      },
    ],
  },
  approach: {
    eyebrow: "05. Our Approach",
    headline:
      "A Five-Stage Framework for Business Registration & Corporate Affairs.",
    intro:
      "We apply a structured process to help clients move from business formation to successful registration and ongoing corporate administration.",
    phases: [
      {
        phase: "01",
        title: "Consultation & Structure Assessment",
        subtitle: "Understanding Your Business. Identifying the Right Structure.",
        description:
          "We begin by understanding your business objectives, ownership arrangements, proposed activities and intended corporate structure.",
        activities: [
          "Initial business consultation.",
          "Assessment of the proposed business structure.",
          "Review of ownership and partnership arrangements.",
          "Preliminary name availability assessment.",
          "Identification of applicable CAC requirements.",
          "Identification of any additional regulatory considerations.",
        ],
        outcome:
          "A clear understanding of the proposed registration structure and the requirements for proceeding.",
      },
      {
        phase: "02",
        title: "Documentation & Application Preparation",
        subtitle: "Preparing the Information. Getting the Details Right.",
        description:
          "We coordinate the collection, review and preparation of the information and supporting documents required for the selected registration or filing.",
        activities: [
          "Name reservation coordination.",
          "Preparation of registration information.",
          "Review of director, shareholder, trustee or partner details.",
          "Preparation of relevant constitutional documents.",
          "Review of share capital and ownership information.",
          "Compilation of supporting documentation.",
        ],
        outcome:
          "A properly organised application package ready for submission through the relevant CAC process.",
      },
      {
        phase: "03",
        title: "CAC Filing & Registration Coordination",
        subtitle: "Submitting the Application. Managing the Process.",
        description:
          "We coordinate the relevant filing process through the CAC registration platform and monitor application progress.",
        activities: [
          "Online application submission.",
          "Coordination of applicable statutory payments.",
          "Monitoring of application status.",
          "Response coordination for CAC queries.",
          "Follow-up on required corrections or additional documentation.",
          "Collection and review of approved registration documents.",
        ],
        outcome:
          "An approved registration or completed filing, subject to CAC review and approval.",
      },
      {
        phase: "04",
        title: "Post-Registration & Corporate Documentation",
        subtitle: "Organising Your Records. Establishing Corporate Readiness.",
        description:
          "Following successful registration, we help clients organise their corporate records and coordinate any additional post-registration requirements.",
        activities: [
          "Delivery and review of registration documents.",
          "Organisation of statutory corporate records.",
          "Post-incorporation filing coordination.",
          "Corporate information verification.",
          "Identification of relevant compliance obligations.",
          "Guidance on applicable next steps.",
        ],
        outcome:
          "An organised corporate record structure and clearer understanding of ongoing responsibilities.",
      },
      {
        phase: "05",
        title: "Ongoing Corporate Affairs & Compliance",
        subtitle: "Maintaining Accuracy. Supporting Business Continuity.",
        description:
          "We provide continuing support for applicable corporate filings and changes as the business develops.",
        activities: [
          "Annual return filing coordination.",
          "Changes in directors, shareholders and trustees.",
          "Registered address and company information updates.",
          "Share capital and constitutional amendments.",
          "Persons with Significant Control updates.",
          "Corporate record maintenance and compliance reviews.",
        ],
        outcome:
          "Better-maintained corporate records and a more structured approach to statutory compliance.",
      },
    ],
  },
  whoWeServe: {
    eyebrow: "06. Who We Serve",
    headline:
      "Business Registration & Corporate Support Across Every Stage of Enterprise Development.",
    intro:
      "Our services are designed for individuals, organisations and investors seeking to establish or maintain a recognised corporate presence in Nigeria.",
    segments: [
      {
        title: "Entrepreneurs & Start-ups",
        description:
          "For individuals launching new ventures and seeking to formalise their business activities through an appropriate legal structure.",
      },
      {
        title: "Small & Medium-Sized Enterprises",
        description:
          "For growing businesses requiring company registration, corporate amendments, annual returns and ongoing filing support.",
      },
      {
        title: "Established Companies & Corporate Groups",
        description:
          "For organisations managing multiple entities, changes in ownership, share capital transactions and continuing corporate obligations.",
      },
      {
        title: "Foreign Investors & International Businesses",
        description:
          "For international entrepreneurs and investors exploring corporate establishment and participation in the Nigerian market, subject to applicable local and sector-specific requirements.",
      },
      {
        title: "Family-Owned Businesses",
        description:
          "For family enterprises seeking formal corporate structures, accurate ownership records, professional administration and business continuity.",
      },
      {
        title: "Non-Governmental Organisations & Foundations",
        description:
          "For eligible associations, charities, foundations and development organisations requiring incorporated trustee registration and ongoing corporate administration.",
      },
      {
        title: "Religious & Community Organisations",
        description:
          "For eligible religious bodies, community associations and other organisations seeking incorporation as trustees.",
      },
      {
        title: "Professional Partnerships & Service Firms",
        description:
          "For eligible professional and commercial practices considering business names, limited liability partnerships or other suitable structures.",
      },
      {
        title: "Investors & Business Acquirers",
        description:
          "For individuals and organisations requiring corporate searches, status verification and relevant documentation for business transactions and due diligence.",
      },
    ],
  },
  perspective: {
    eyebrow: "07. Our Perspective",
    headline:
      "Registration Is the Beginning. Corporate Discipline Sustains the Business.",
    imageSrc: "/images/services/business-registration-compliance-2.jpg",
    imageAlt:
      "Executive holding issued Corporate Affairs Commission registration certificates",
    paragraphs: [
      "At PBO Global Consults, we believe business registration should be treated as the foundation of a properly structured enterprise, not merely an administrative requirement.",
      "A business needs more than a certificate to build long-term credibility. It needs accurate records, appropriate governance, responsible ownership structures and consistent attention to statutory obligations.",
      "As organisations grow, changes in directors, shareholders, ownership, share capital, business activities and corporate structure must be properly documented and filed where required.",
      "That is why our approach extends beyond initial incorporation.",
      "We support clients through the wider corporate lifecycle, helping them establish their businesses correctly, maintain their corporate identity and manage important statutory changes as their organisations evolve.",
      "Our objective is to make the process of establishing and maintaining a Nigerian business more structured, accessible and professionally managed. Because a well-established business deserves a well-maintained corporate foundation.",
    ],
  },
  regulatoryNote: {
    eyebrow: "Important Service Scope & Regulatory Note",
    paragraphs: [
      "PBO Global Consults provides business registration guidance, documentation support, application coordination and corporate affairs administration.",
      "All statutory registrations, approvals, certificates and official corporate records are issued by the Corporate Affairs Commission or the relevant competent authority.",
      "Certain businesses may also require additional approvals, licences or registrations from sector regulators and other government agencies. Examples include financial services, insurance, telecommunications, healthcare, education and other regulated activities.",
      "Where required, we can help clients identify the additional regulatory considerations and coordinate appropriate professional support.",
      "Our services do not replace independent legal, tax or regulated professional advice where such advice is required.",
      "CAC processing times, statutory fees, documentary requirements and approval outcomes remain subject to the Commission's current procedures and review.",
    ],
  },
  engageCta: {
    eyebrow: "Engage PBO Global Consults",
    title: "Ready to Register, Formalise or Strengthen Your Business?",
    paragraphs: [
      "Whether you are registering a new company, establishing a business name, incorporating an association, updating corporate records or managing ongoing CAC compliance, PBO Global Consults is ready to support your next step.",
      "Let us help you establish the right corporate structure, organise your documentation and navigate the relevant registration and filing processes with greater clarity and confidence.",
    ],
    motto: "Complexity and Urgency. Simplified.",
    primaryLabel: "Request a Business Registration Consultation",
    secondaryLabel: "Contact Our Desks",
  },
};
