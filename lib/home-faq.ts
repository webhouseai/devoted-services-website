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
    q: "Who do you work with?",
    paragraphs: [
      "We support property managers, real estate agents, landlords, homeowners, and commercial clients. Our services are coordinated under one roof — so the same team can help whether it is a rental repair, a home fix, or site maintenance.",
    ],
  },
]

export function homeFaqItemsForSchema(): { question: string; answer: string }[] {
  return homeFaqItems.map((item) => ({
    question: item.q,
    answer: item.paragraphs.join(" "),
  }))
}
