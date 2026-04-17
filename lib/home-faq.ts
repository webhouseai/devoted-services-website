export type HomeFaqItem = {
  id: string
  q: string
  paragraphs: string[]
}

export const homeFaqItems: HomeFaqItem[] = [
  {
    id: "tenant-complaints",
    q: "How do you handle tenant complaints or issues?",
    paragraphs: [
      "We prioritise clear communication and fast resolution. Our team works directly with tenants to resolve issues professionally, keeping property managers informed every step of the way.",
    ],
  },
  {
    id: "areas",
    q: "What areas do you service?",
    paragraphs: [
      "We operate across Sydney, with a strong presence across most of Sydney and can scale to meet broader portfolio needs.",
    ],
  },
  {
    id: "quality",
    q: "How do you ensure quality workmanship?",
    paragraphs: [
      "Our technicians are vetted professionals, and we use a strict quality checklist for every job. Repeat business and referrals are proof of our commitment to excellence.",
    ],
  },
  {
    id: "different",
    q: "What makes Devoted Services different from other providers?",
    paragraphs: [
      "We combine fast response times, compliance expertise, and transparent communication with a personable, reliable service. We are customer-centric in our delivery and ensure that our service is always above and beyond.",
    ],
  },
  {
    id: "only-agents",
    q: "Do you only work with real estate agents and strata companies?",
    paragraphs: [
      "No — while we specialise in supporting real estate agents and strata companies, we also work directly with landlords and homeowners. Whether it’s a one‑off repair or ongoing property care, our team is here to help.",
    ],
  },
]

export function homeFaqItemsForSchema(): { question: string; answer: string }[] {
  return homeFaqItems.map((item) => ({
    question: item.q,
    answer: item.paragraphs.join(" "),
  }))
}
