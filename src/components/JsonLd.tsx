import {
  BRAND_ALIASES,
  BRAND_PARENT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";

type FaqItem = { q: string; a: string };

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: [...BRAND_ALIASES, BRAND_PARENT],
    legalName: BRAND_PARENT,
    url: SITE_URL,
    logo: `${SITE_URL}/brand-logo.png`,
    image: `${SITE_URL}/og.jpg`,
    email: "support@sparkhire.dpdns.org",
    sameAs: [],
    description: SITE_DESCRIPTION,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
      alternateName: BRAND_ALIASES,
    },
    parentOrganization: {
      "@type": "Organization",
      name: BRAND_PARENT,
      url: `${SITE_URL}/sparkvault/`,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: BRAND_ALIASES,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: BRAND_PARENT, url: SITE_URL },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/download/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SoftwareAppJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    alternateName: ["SparkHire by SparkVault", "Spark Hire idle PC", BRAND_PARENT],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Windows 10, Windows 11, Android",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: `${SITE_TAGLINE}. ${SITE_DESCRIPTION}`,
    url: `${SITE_URL}/download/`,
    downloadUrl: `${SITE_URL}/download/`,
    image: `${SITE_URL}/brand-logo.png`,
    screenshot: `${SITE_URL}/og.jpg`,
    author: { "@type": "Organization", name: BRAND_PARENT, url: SITE_URL },
    publisher: { "@type": "Organization", name: BRAND_PARENT },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  crumbs,
}: {
  crumbs: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
