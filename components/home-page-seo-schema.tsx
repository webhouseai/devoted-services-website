import { homeFaqItemsForSchema } from "@/lib/home-faq"

const SITE = "https://www.devotedservices.com.au"

export function HomePageSeoSchema() {
  const faqEntities = homeFaqItemsForSchema()
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntities.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Devoted Services",
    url: SITE,
    logo: `${SITE}/devoted-logo.png`,
    description:
      "All-in-one maintenance and repairs across Sydney — handyman, electrical, plumbing, gardens, painting, cleaning, and more under one roof.",
    email: "support@devotedservices.com.au",
    telephone: "+61430421184",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Sydney",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }} />
    </>
  )
}
