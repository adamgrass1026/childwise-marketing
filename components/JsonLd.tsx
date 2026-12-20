const SITE_URL = "https://www.childwisesoftware.com";

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "ChildWise",
  legalName: "ChildWise Software",
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  description:
    "ChildWise is our complete childcare management system (CMS) for daycare centers, preschools, and in-home providers. Attendance-built staff scheduling, AI-drafted observations, predictive enrollment, and billing in one connected system.",
  email: "hello@childwisesoftware.com",
  sameAs: ["https://childwiselearning.com"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "Sales",
      email: "hello@childwisesoftware.com",
      areaServed: "US",
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "Privacy",
      email: "privacy@childwisesoftware.com",
      areaServed: "US",
      availableLanguage: ["English"],
    },
  ],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "ChildWise",
  description:
    "Childcare management software — scheduling, observations, enrollment, and billing for childcare centers.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
};

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "ChildWise",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Childcare Management Software",
  operatingSystem: "Web, iOS, Android",
  url: SITE_URL,
  description:
    "ChildWise is a complete childcare management system that builds staff schedules from attendance, drafts developmental observations for teacher approval, forecasts enrollment, and handles billing for childcare centers and in-home daycares.",
  featureList: [
    "Attendance-built staff scheduling",
    "State-licensed ratio compliance",
    "AI-drafted child observations",
    "Predictive enrollment forecasting",
    "Parent messaging and attendance",
    "Billing and invoicing",
    "Time clock and payroll",
  ],
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
  ],
};

export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      website,
      softwareApplication,
      breadcrumb,
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
