export type Audience = {
  slug: string
  /** Label shown in navigation */
  navLabel: string
  title: string
  description: string
  eyebrow: string
  heroTitle: string
  heroBody: string
  /** Short value props under hero */
  pillars: { title: string; body: string }[]
  /** Intro paragraph for the services section on the page */
  servicesIntro: string
}

export const AUDIENCES: Audience[] = [
  {
    slug: "property-managers",
    navLabel: "Property managers",
    title: "Property managers",
    description:
      "One coordinated maintenance partner for portfolios across Sydney — clear quotes, reliable execution, and reporting your office can trust.",
    eyebrow: "Portfolio teams",
    heroTitle: "Maintenance that fits how your office runs",
    heroBody:
      "From urgent tenant issues to planned make-goods, we slot into your workflow with itemised quotes, photo updates, and invoices that are easy to reconcile.",
    pillars: [
      {
        title: "Fewer vendors to manage",
        body: "Handyman, electrical, plumbing, gardens, cleaning, and more — coordinated under one roof instead of five different phone numbers.",
      },
      {
        title: "Clear communication",
        body: "We keep owners, tenants, and your team informed with practical updates and before-and-after context where it helps.",
      },
      {
        title: "Built for scale",
        body: "Whether it is a single urgent job or steady work across a large rent roll, we structure jobs consistently so your team spends less time chasing status.",
      },
    ],
    servicesIntro:
      "These are the core services property teams use most often. Every service is available with the same coordinated quoting and job completion process.",
  },
  {
    slug: "real-estate-and-landlords",
    navLabel: "Real estate & landlords",
    title: "Real estate agents & landlords",
    description:
      "Presentation-ready repairs and refreshes for listings, inspections, and investment properties — without spinning up a new contractor for every trade.",
    eyebrow: "Agents & owners",
    heroTitle: "Listings and rentals — trades covered end to end",
    heroBody:
      "Prepare a property for market, close out a tenancy, or keep an investment humming. We handle the trades so you can focus on tenants, buyers, and negotiations.",
    pillars: [
      {
        title: "Photo-ready results",
        body: "Painting touch-ups, minor repairs, and cleaning aligned to what buyers and tenants actually notice.",
      },
      {
        title: "Landlord peace of mind",
        body: "Clear scopes and predictable communication — useful when owners want confidence without micromanaging every site visit.",
      },
      {
        title: "Speed when it matters",
        body: "Campaign deadlines and vacant possession dates do not wait. We help you sequence work so handovers stay on track.",
      },
    ],
    servicesIntro:
      "Choose a service to see what we cover. If you are not sure where to start, tell us the address and the outcome you need — we will recommend the right sequence.",
  },
  {
    slug: "residential",
    navLabel: "Residential",
    title: "Residential customers",
    description:
      "Home maintenance and repairs across Sydney — one team for multiple trades, with straightforward quoting and professional workmanship.",
    eyebrow: "Homes",
    heroTitle: "Home maintenance without the runaround",
    heroBody:
      "Leaks, odd jobs, gardens, rubbish, and more — book work with a team that can cover the breadth of what a household needs, coordinated in one place.",
    pillars: [
      {
        title: "One place to call",
        body: "Reduce the guesswork of finding a new specialist for every task. We cover a wide trade mix under Devoted Services.",
      },
      {
        title: "Respect for your home",
        body: "Neat site habits, clear explanations, and work scoped before we start.",
      },
      {
        title: "Honest timelines",
        body: "We will tell you what can be done immediately, what needs parts, and what should be sequenced.",
      },
    ],
    servicesIntro:
      "Browse individual services below, or contact us with a list — we will bundle what makes sense and quote it clearly.",
  },
  {
    slug: "commercial-industrial",
    navLabel: "Commercial & industrial",
    title: "Commercial & industrial",
    description:
      "Responsive maintenance for workplaces, warehouses, and industrial sites — coordinated trades and practical reporting for operational teams.",
    eyebrow: "Workplaces",
    heroTitle: "Keep sites operational with coordinated trades",
    heroBody:
      "From fit-out fixes to reactive repairs, we support commercial and industrial clients who need dependable execution and clear documentation — not a patchwork of one-off contractors.",
    pillars: [
      {
        title: "Operational focus",
        body: "We work around access constraints and business hours where possible, and communicate risks early.",
      },
      {
        title: "Breadth of trades",
        body: "Electrical, plumbing, handyman, glass, rubbish removal, and more — aligned to site needs.",
      },
      {
        title: "Documentation-friendly",
        body: "Quotes and invoicing structured to help your approvals and cost tracking.",
      },
    ],
    servicesIntro:
      "These services are commonly used on commercial and industrial jobs. Tell us your site requirements and compliance notes — we will align the scope.",
  },
]

export function getAudienceBySlug(slug: string): Audience | undefined {
  return AUDIENCES.find((a) => a.slug === slug)
}

export function getAllAudienceSlugs(): string[] {
  return AUDIENCES.map((a) => a.slug)
}
