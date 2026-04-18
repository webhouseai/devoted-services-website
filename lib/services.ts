export type Service = {
  slug: string
  title: string
  shortDescription: string
  /** Longer copy for the dedicated service page */
  intro: string[]
  highlights: string[]
}

export const SERVICES: Service[] = [
  {
    slug: "handyman",
    title: "Handyman services",
    shortDescription: "General repairs, minor carpentry, and upkeep so everything works and presents well.",
    intro: [
      "From loose hinges to small make-goods, our handyman team handles the everyday fixes that keep homes and workplaces running — without juggling multiple contractors.",
    ],
    highlights: [
      "Repairs and minor installations",
      "Presentation-ready finishes for rentals and sales",
      "Clear scope and quoting before work starts",
    ],
  },
  {
    slug: "electrical",
    title: "Electrical",
    shortDescription: "Licensed electrical work for safety, compliance, and reliable power.",
    intro: [
      "We coordinate electrical jobs with clear access plans and upfront communication — whether it is a rental repair, a commercial fit-out issue, or a residential call-out.",
    ],
    highlights: [
      "Licensed electricians",
      "Fault finding and repairs",
      "Lighting, power points, and safety switches",
    ],
  },
  {
    slug: "lawns-gardens",
    title: "Lawns & gardens",
    shortDescription: "Outdoor maintenance for curb appeal, inspections, and tenant enjoyment.",
    intro: [
      "Neat gardens and tidy lawns make a strong first impression. We help property professionals and homeowners keep outdoor areas under control year-round.",
    ],
    highlights: [
      "Mowing, edging, and garden tidy-ups",
      "Seasonal clean-ups",
      "Ongoing or one-off visits",
    ],
  },
  {
    slug: "plumbing",
    title: "Plumbing",
    shortDescription: "Leaks, blockages, and installations — responsive support when water issues strike.",
    intro: [
      "Plumbing problems escalate quickly. Our team responds with practical fixes and transparent updates so you know what was done and what comes next.",
    ],
    highlights: [
      "Leaks, taps, and toilets",
      "Blocked drains (where appropriate)",
      "Coordination for larger rectification work",
    ],
  },
  {
    slug: "painting-gyprock",
    title: "Painting & gyprock",
    shortDescription: "Refresh walls and ceilings with tidy finishes ready for photos and handover.",
    intro: [
      "Whether it is a touch-up between tenancies or a full refresh, we deliver clean lines and patch repairs that stand up to real-world use.",
    ],
    highlights: [
      "Patch and sand (gyprock)",
      "Interior painting",
      "Make-good support for exits",
    ],
  },
  {
    slug: "blinds-shutters-fly-screens",
    title: "Blinds, shutters & fly screens",
    shortDescription: "Repairs and replacements for window coverings and screens.",
    intro: [
      "Broken blinds and torn fly screens are small details tenants notice. We repair or replace so windows look sharp and function properly.",
    ],
    highlights: [
      "Blinds and shutter issues",
      "Fly screen repairs and replacements",
      "Measurements and install coordination",
    ],
  },
  {
    slug: "rubbish-removal",
    title: "Rubbish removal",
    shortDescription: "Clear-outs and tip runs so spaces are empty, safe, and ready for the next step.",
    intro: [
      "Vacating tenants, deceased estates, and renovation offcuts — we remove waste efficiently and leave the site ready for trades or handover.",
    ],
    highlights: [
      "Household and light commercial clear-outs",
      "Tip runs and disposal coordination",
      "Works well with make-goods and cleaning",
    ],
  },
  {
    slug: "glass-works",
    title: "Glass works",
    shortDescription: "Windows and glazing — assessed, quoted, and closed out with minimal back-and-forth.",
    intro: [
      "Cracked panes and faulty windows affect security and comfort. We log the issue, arrange assessment, and manage the repair path end to end.",
    ],
    highlights: [
      "Residential and commercial glazing support",
      "Clear communication on lead times",
      "Photo updates where useful",
    ],
  },
  {
    slug: "cleaning",
    title: "Cleaning",
    shortDescription: "Deep and exit cleans aligned with handover expectations.",
    intro: [
      "Cleaning is often the last step before keys go back or a new tenant moves in. We align scope with your checklist so there are no surprises at inspection.",
    ],
    highlights: [
      "Exit and deep cleans",
      "Listing presentation cleans",
      "Optional add-ons discussed upfront",
    ],
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}

export function getAllServiceSlugs(): string[] {
  return SERVICES.map((s) => s.slug)
}
