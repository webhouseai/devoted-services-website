import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { homeFaqItems } from "@/lib/home-faq"
import { AUDIENCES } from "@/lib/audiences"
import { SERVICES } from "@/lib/services"
import { EnquiryForm } from "@/components/enquiry-form"
import { HomePageSeoSchema } from "@/components/home-page-seo-schema"
import { TwoColumnFaq } from "@/components/two-column-faq"
import { ServiceIcon } from "@/components/service-icon"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SITE_DEFAULT_OG_IMAGE } from "@/lib/seo"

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

const HOME_PAGE_TITLE = "Devoted Services | Trades & Property Maintenance in Sydney"

export const metadata: Metadata = {
  title: {
    absolute: HOME_PAGE_TITLE,
  },
  description:
    "Handyman, electrical, plumbing, gardens, painting, cleaning, rubbish removal, and more — coordinated under one roof across Sydney. One team, clear quotes, professional results.",
  openGraph: {
    title: HOME_PAGE_TITLE,
    description:
      "Everyday maintenance and repairs for homes, rentals, workplaces, and portfolios — multiple trades coordinated in one place.",
    url: "https://www.devotedservices.com.au/",
    siteName: "Devoted Services",
    locale: "en_AU",
    type: "website",
    images: [{ url: SITE_DEFAULT_OG_IMAGE, alt: "Devoted Services | property maintenance" }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_PAGE_TITLE,
    description:
      "Handyman, electrical, plumbing, gardens, and more — coordinated under one roof across Sydney.",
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
                Sydney · All trades, one team
              </p>
              <h1 className="text-balance text-white">All‑In‑One Maintenance & Repairs Under One Roof</h1>
              <p className="mt-5 max-w-xl text-base text-white/88 md:text-lg">
                Devoted Services brings together handyman, electrical, plumbing, gardens, painting, cleaning, rubbish
                removal, and more — so you spend less time coordinating contractors and more time on what matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className={cn(buttonVariants())}>
                  Contact Us
                </Link>
                <Link href="/services" className={cn(buttonVariants({ variant: "outline", className: "border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white" }))}>
                  View services
                </Link>
              </div>
            </div>

            <div className="rounded-md border border-border bg-white p-5 text-foreground shadow-2xl md:p-6">
              <p className="mb-3 text-xl font-bold md:text-2xl">Request a quote</p>
              <EnquiryForm fieldPrefix="hero" textareaClassName="min-h-28" />
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 border-b border-border bg-muted/35 py-14 md:py-20">
          <div className="site-container">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.12em] text-primary">Why Devoted</p>
            <h2 className="mx-auto mt-2 max-w-3xl text-center text-balance">One Coordinated Team for Property & Site Care</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Breadth of trades",
                  body: "From urgent fixes to planned refreshes — cover the work without juggling a separate vendor for every ticket.",
                },
                {
                  title: "Clear communication",
                  body: "Itemised quotes, practical updates, and documentation that makes handovers and approvals easier.",
                },
                {
                  title: "Built for real jobs",
                  body: "Homes, rentals, workplaces, and portfolios — we structure work so it finishes on time and presents well.",
                },
              ].map((card) => (
                <article key={card.title} className="rounded-md border border-border bg-background p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-foreground md:text-xl">{card.title}</h3>
                  <p className="mt-3 text-base text-muted-foreground">{card.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:gap-8 lg:gap-12">
              <p className="shrink-0 text-sm font-semibold uppercase tracking-[0.12em] text-foreground md:pt-0.5">
                Trusted Partners
              </p>
              <div className="clients-marquee-row min-w-0 flex-1 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]">
                <div className="clients-marquee-track">
                  <div className="clients-marquee-set items-center opacity-90">
                    {PARTNER_IMAGES.map((src) => (
                      <Image
                        key={`${src}-a`}
                        src={src}
                        alt=""
                        width={140}
                        height={56}
                        className="h-10 w-auto object-contain md:h-12"
                      />
                    ))}
                  </div>
                  <div className="clients-marquee-set items-center opacity-90" aria-hidden>
                    {PARTNER_IMAGES.map((src) => (
                      <Image
                        key={`${src}-b`}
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
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-28 border-b border-border py-14 md:py-20"
          aria-labelledby="audiences-heading"
        >
          <div className="site-container">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Who we serve</p>
            <h2 id="audiences-heading" className="mt-2 max-w-3xl text-balance">
              Landing pages tailored to how you use maintenance
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Whether you run a rent roll, own investment properties, maintain a home, or operate a site — the services are
              the same, but the priorities change. Choose the path that fits you.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {AUDIENCES.map((a) => (
                <Link
                  key={a.slug}
                  href={`/for/${a.slug}`}
                  className="group rounded-md border border-border bg-background p-6 shadow-sm transition-colors hover:border-primary/25 hover:bg-muted/40"
                >
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary md:text-xl">{a.navLabel}</h3>
                  <p className="mt-3 text-sm text-muted-foreground md:text-base">{a.description}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-primary">Read more →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-28 py-14 md:py-20">
          <div className="site-container">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">What we offer</p>
            <h2 className="mt-2 max-w-3xl text-balance">Services — explore each trade in detail</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Tap through to see what we cover, typical inclusions, and how we run jobs — then request a quote when you are
              ready.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="flex gap-4 rounded-md border border-border bg-background p-5 transition-colors hover:border-primary/25 hover:bg-muted/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <ServiceIcon slug={service.slug} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground md:text-base">{service.shortDescription}</p>
                    <span className="mt-3 inline-block text-sm font-semibold text-primary">View service →</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/services" className={cn(buttonVariants({ variant: "outline" }))}>
                Full services directory
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/30 py-14 md:py-20">
          <div className="site-container grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="order-2 overflow-hidden rounded-md border border-border shadow-lg lg:order-1">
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
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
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
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Ready when you are</p>
              <h2 className="mt-2 text-balance">Maintenance without the runaround</h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Tell us what you need — we will recommend the right trades, sequence the work, and keep you updated from quote
                to completion.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className={cn(buttonVariants())}>
                  Contact Us
                </Link>
                <Link href="/services" className={cn(buttonVariants({ variant: "outline" }))}>
                  Browse services
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-md border border-border shadow-lg">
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

        <TwoColumnFaq
          eyebrow="FAQ"
          title="Answers to Your Common Questions"
          titleId="faq-heading"
          items={homeFaqItems.map((item) => ({
            id: item.id,
            question: item.q,
            answer: item.paragraphs,
          }))}
        />

        <section
          id="contact"
          className="scroll-mt-28 border-t border-border bg-secondary pt-14 pb-8 md:pt-16 md:pb-10"
        >
          <div className="site-container w-full">
            <div className="w-full rounded-md border border-white/15 bg-white/[0.07] px-6 py-10 text-center shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] backdrop-blur-sm md:px-12 md:py-14">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/75">Get in touch</p>
              <h2 className="mt-3 mx-auto max-w-2xl text-balance text-white">Ready to brief us on your next job?</h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-white/85 md:text-lg">
                Tell us about the property or site, access, and urgency on our contact page — we will come back with next
                steps and timing.
              </p>
              <Link
                href="/contact"
                className={cn(buttonVariants({ className: "mt-8 mx-auto min-w-[12rem]" }))}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
