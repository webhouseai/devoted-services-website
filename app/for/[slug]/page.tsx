import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllAudienceSlugs, getAudienceBySlug } from "@/lib/audiences"
import { SERVICES } from "@/lib/services"
import { EnquiryForm } from "@/components/enquiry-form"
import { ServiceIcon } from "@/components/service-icon"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const SITE = "https://www.devotedservices.com.au"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllAudienceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const audience = getAudienceBySlug(slug)
  if (!audience) {
    return { title: "Not found" }
  }
  const url = `${SITE}/for/${slug}`
  return {
    title: audience.title,
    description: audience.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${audience.title} | Devoted Services`,
      description: audience.description,
      url,
      siteName: "Devoted Services",
      locale: "en_AU",
      type: "website",
    },
  }
}

export default async function AudiencePage({ params }: Props) {
  const { slug } = await params
  const audience = getAudienceBySlug(slug)
  if (!audience) {
    notFound()
  }

  return (
    <main>
      <section className="border-b border-border bg-muted/35 py-14 md:py-20">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">{audience.eyebrow}</p>
          <h1 className="mt-2 max-w-3xl text-balance">{audience.heroTitle}</h1>
          <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">{audience.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className={cn(buttonVariants())}>
              Contact us
            </Link>
            <Link href="/services" className={cn(buttonVariants({ variant: "outline" }))}>
              Browse all services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="site-container">
          <h2 className="text-balance">Why teams choose Devoted Services</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {audience.pillars.map((p) => (
              <article key={p.title} className="rounded-md border border-border bg-background p-6 shadow-sm">
                <h3 className="text-lg font-bold text-foreground md:text-xl">{p.title}</h3>
                <p className="mt-3 text-base text-muted-foreground">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/25 py-14 md:py-20" id="services">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Services</p>
          <h2 className="mt-2 max-w-3xl text-balance">What we can help you with</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">{audience.servicesIntro}</p>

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
                  <span className="mt-3 inline-block text-sm font-semibold text-primary">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-14 md:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-start lg:gap-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">Next step</p>
            <h2 className="mt-2 text-balance">Tell us about the job</h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Share the address, access details, photos, and urgency — we will come back with next steps and timing.
            </p>
          </div>
          <div className="rounded-md border border-border bg-background p-5 shadow-sm md:p-6">
            <p className="mb-3 text-xl font-bold md:text-2xl">Request a quote</p>
            <EnquiryForm fieldPrefix={`audience-${audience.slug}`} textareaClassName="min-h-28" />
          </div>
        </div>
      </section>
    </main>
  )
}
