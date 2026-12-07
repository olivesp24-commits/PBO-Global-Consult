export interface ClientOrganisation {
  id: string;
  name: string;
  sector: string;
  logoSrc: string;
  logoAlt: string;
}

export const CLIENT_ORGANISATIONS: ClientOrganisation[] = [
  {
    id: "azeta-consultant",
    name: "Azeta Consultant",
    sector: "Advisory & Consulting",
    logoSrc: "/images/clients/azeta-consultant.jpg",
    logoAlt: "Azeta Consultant official logo",
  },
  {
    id: "bucket-and-brush",
    name: "Bucket & Brush Integrated Services Ltd",
    sector: "Facility Management & Operations",
    logoSrc: "/images/clients/bucket-and-brush.jpg",
    logoAlt: "Bucket & Brush Integrated Services Ltd official logo",
  },
  {
    id: "prichio-technical",
    name: "Prichio Technical",
    sector: "Technical & Engineering Services",
    logoSrc: "/images/clients/prichio-technical.jpg",
    logoAlt: "Prichio Technical official logo",
  },
  {
    id: "lejel-real-estate",
    name: "Lejel Real Estate",
    sector: "Real Estate & Property Development",
    logoSrc: "/images/clients/lejel-real-estate.jpg",
    logoAlt: "Lejel Real Estate official logo",
  },
  {
    id: "beezas-flavors",
    name: "Beeza's Flavors & More",
    sector: "Food & Consumer Hospitality",
    logoSrc: "/images/clients/beezas-flavors.jpg",
    logoAlt: "Beeza's Flavors & More official logo",
  },
  {
    id: "oj-invictus-services",
    name: "OJ Invictus Services",
    sector: "Enterprise & Support Services",
    logoSrc: "/images/clients/oj-invictus.jpg",
    logoAlt: "OJ Invictus Services official logo",
  },
  {
    id: "astron-energies",
    name: "Astron Energies",
    sector: "Solar & Energy Solutions",
    logoSrc: "/images/clients/astron-energies.jpg",
    logoAlt: "Astron Energies official logo",
  },
  {
    id: "hunger-affaiz",
    name: "Hunger Affaiz",
    sector: "Food Services & Hospitality",
    logoSrc: "/images/clients/hunger-affaiz.jpg",
    logoAlt: "Hunger Affaiz official logo",
  },
  {
    id: "fair-queen-collections",
    name: "Fair Queen Collections",
    sector: "Lifestyle & Retail Brand",
    logoSrc: "/images/clients/fair-queen-collections.jpg",
    logoAlt: "Fair Queen Collections official logo",
  },
];
