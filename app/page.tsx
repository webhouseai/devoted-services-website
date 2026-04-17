import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ComponentType } from "react"
import {
  BoltIcon,
  PaintBrushIcon,
  RectangleGroupIcon,
  SparklesIcon,
  SunIcon,
  TrashIcon,
  WindowIcon,
  WrenchIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline"
import { homeFaqItems } from "@/lib/home-faq"
import { EnquiryForm } from "@/components/enquiry-form"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { HomePageSeoSchema } from "@/components/home-page-seo-schema"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

const SERVICES: { title: string; description: string; Icon: ComponentType<{ className?: string }> }[] = [
  { title: "Handyman Services", description: "General repairs and upkeep to keep properties presentation-ready.", Icon: WrenchScrewdriverIcon },
  { title: "Electrical", description: "Licensed electrical work coordinated with your tenancy workflow.", Icon: BoltIcon },
  { title: "Lawns & Gardens", description: "Curb appeal and outdoor maintenance for listings and inspections.", Icon: SunIcon },
  { title: "Plumbing", description: "Responsive plumbing support with clear updates for your office.", Icon: WrenchIcon },
  { title: "Painting & Gyprock", description: "Make-good and refresh work with tidy finishes and photo-ready results.", Icon: PaintBrushIcon },
  { title: "Blinds, Shutters & Fly Screens", description: "Repairs and replacements that tenants notice — handled end to end.", Icon: RectangleGroupIcon },
  { title: "Rubbish Removal", description: "Clear-outs and tip runs so vacant properties are ready faster.", Icon: TrashIcon },
  { title: "Glass Works", description: "Windows and glazing issues logged, quoted and closed out cleanly.", Icon: WindowIcon },
  { title: "Cleaning", description: "Deep and exit cleans aligned with handover expectations.", Icon: SparklesIcon },
]

const STEPS = [
  {
    n: "01",
    title: "Request a Service",
    body: "Submit your job details with photos and a description direct to us— fast, simple, and hassle‑free.",
  },
  {
    n: "02",
    title: "Tailored Quote & Compliance Check",
    body: "Receive a clear, itemised quote with compliance guaranteed.",
  },
  {
    n: "03",
    title: "Professional Execution",
    body: "Our expert team completes the work in a timely manner, with quality workmanship and minimal disruption.",
  },
  {
    n: "04",
    title: "Job Completion",
    body: "You get before‑and‑after photos with your invoice, sent on time and with any other noteworthy findings.",
  },
]

const PARTNER_IMAGES = [
  "/partner-images-3.png",
  "/partner-images-4.png",
  "/partner-images-5.png",
  "/partner-images-6.png",
  "/partner-images-7.png",
  "/partner-images-8.png",
]

export const metadata: Metadata = {
  title: {
    absolute: "Devoted Services — Complete Property Care Under One Roof",
  },
  description:
    "Streamline your property management workflow. Comprehensive maintenance and repairs for real estate agents across Sydney. One call, one invoice, job done.",
  openGraph: {
    title: "Devoted Services — Complete Property Care Under One Roof",
    description:
      "Streamline your property management workflow. Comprehensive maintenance and repairs for agents. One call, one invoice, job done.",
    url: "https://www.devotedservices.com.au/",
    siteName: "Devoted Services",
    locale: "en_AU",
    type: "website",
    images: [{ url: SITE_DEFAULT_OG_IMAGE, alt: "Devoted Services — property maintenance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devoted Services — Complete Property Care Under One Roof",
    description:
      "Streamline your property management workflow. Comprehensive maintenance and repairs for agents. One call, one invoice, job done.",
    images: [SITE_DEFAULT_OG_IMAGE],
  },
}

export default function Page() {
  return (
    <>
      <HomePageSeoSchema />
      <main className="min-h-[40vh]">
        <section className="relative overflow-hidden bg-secondary" aria-label="Hero">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${SITE_DEFAULT_OG_IMAGE}')` }}
            aria-hidden
          />
          <div className="hero-gradient-r" aria-hidden />

          <div className="site-container relative grid min-h-[28rem] items-center gap-10 py-14 md:min-h-[34rem] md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-20">
            <div className="text-white">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-white/80">
                Sydney · Real estate & strata
              </p>
              <h1 className="text-balance text-white">The All‑In‑One Maintenance Partner for Real Estate Agents</h1>
              <p className="mt-5 max-w-xl text-base text-white/88 md:text-lg">
                Streamline your property management workflow. We provide comprehensive maintenance and repairs for agents. One call, one invoice, job done.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "bg-primary text-primary-foreground hover:bg-primary/90")}>
                  Contact Us
                </Link>
                <a
                  href="mailto:support@devotedservices.com.au"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                  )}
                >
                  support@devotedservices.com.au
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-white p-5 text-foreground shadow-2xl md:p-6">
              <p className="mb-3 text-xl font-bold md:text-2xl">Request a quote</p>
              <EnquiryForm fieldPrefix="hero" textareaClassName="min-h-28" />
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 border-b border-border bg-muted/35 py-14 md:py-20">
          <div className="site-container">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-primary">Achievements</p>
            <h2 className="mx-auto mt-2 max-w-3xl text-center text-balance">Trusted by Property Managers Across Sydney</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Compliance first",
                  body: "Work structured around tenancy and strata requirements so your office stays audit-ready.",
                },
                {
                  title: "Repeat business",
                  body: "Teams come back because communication is clear, quotes are itemised, and jobs finish on time.",
                },
                {
                  title: "Portfolio scale",
                  body: "From single jobs to multi-office portfolios — one workflow, consistent reporting.",
                },
              ].map((card) => (
                <article key={card.title} className="rounded-2xl border border-border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-foreground md:text-xl">{card.title}</h3>
                  <p className="mt-3 text-base text-muted-foreground">{card.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-14">
              <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-muted-foreground">Trusted partners</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-90">
                {PARTNER_IMAGES.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={140}
                    height={56}
                    className="h-10 w-auto object-contain md:h-12"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-28 py-14 md:py-20">
          <div className="site-container">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">What we offer</p>
            <h2 className="mt-2 max-w-3xl text-balance">Complete Property Care Under One Roof</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              One coordinated team for the trades your listings and managements rely on — without chasing individual contractors.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {SERVICES.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/25 hover:bg-muted/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground md:text-base">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/30 py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="order-2 overflow-hidden rounded-2xl border border-border shadow-lg lg:order-1">
              <Image
                src="/section-image-2.jpg"
                alt="Property maintenance professional at work"
                width={900}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Work process</p>
              <h2 className="mt-2 text-balance">How It Works</h2>
              <ol className="mt-8 space-y-6">
                {STEPS.map((step) => (
                  <li key={step.n} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{step.title}</h3>
                      <p className="mt-1 text-muted-foreground">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Your partner in property care</p>
              <h2 className="mt-2 text-balance">Maintenance Made Easy for Property Managers</h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                We handle the hard work with precision and transparency—so you can focus on managing relationships, not chasing trades.
              </p>
              <Link href="/contact" className={cn(buttonVariants({ size: "lg", className: "mt-8" }))}>
                Contact Us
              </Link>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-lg">
              <Image
                src="/section-image-3.jpg"
                alt="Team coordinating property maintenance"
                width={900}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-muted/25 py-14 md:py-20" aria-labelledby="faq-heading">
          <div className="site-container mx-auto max-w-3xl">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-primary">FAQ</p>
            <h2 id="faq-heading" className="mt-2 text-center text-balance">
              Answers to Your Common Questions
            </h2>
            <Accordion multiple keepMounted className="mt-8 bg-background">
              {homeFaqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} id={`faq-${item.id}`}>
                  <AccordionTrigger className="px-4 text-base font-semibold text-foreground md:px-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-4 text-base leading-relaxed text-muted-foreground md:px-5 md:text-[1.02rem]">
                    {item.paragraphs.map((paragraph, i) => (
                      <p key={`${item.id}-p${i}`}>{paragraph}</p>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 border-t border-border bg-secondary py-14 text-secondary-foreground md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
            <div>
              <h2 className="text-balance text-white">Contact Us</h2>
              <p className="mt-4 text-white/85 md:text-lg">
                Tell us about the property, access, and urgency — we will come back with next steps and timing.
              </p>
              <div className="mt-8 space-y-4 text-white/95">
                <p>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/65">Phone</span>
                  <br />
                  <a href="tel:+61430421184" className="text-xl font-bold underline-offset-2 hover:underline">
                    0430 421 184
                  </a>
                </p>
                <p>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-white/65">Email</span>
                  <br />
                  <a
                    href="mailto:support@devotedservices.com.au"
                    className="text-xl font-bold underline-offset-2 hover:underline"
                  >
                    support@devotedservices.com.au
                  </a>
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white p-5 text-foreground shadow-xl md:p-6">
              <p className="mb-3 text-xl font-bold md:text-2xl">Send a message</p>
              <EnquiryForm fieldPrefix="footer" textareaClassName="min-h-32" />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
