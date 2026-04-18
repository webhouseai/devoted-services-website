import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAllServiceSlugs, getServiceBySlug } from "@/lib/services"
import { EnquiryForm } from "@/components/enquiry-form"
import { ServiceIcon } from "@/components/service-icon"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const SITE = "https://www.devotedservices.com.au"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    return { title: "Not found" }
  }
  const url = `${SITE}/services/${slug}`
  const description = service.shortDescription
  return {
    title: service.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} | Devoted Services`,
      description,
      url,
      siteName: "Devoted Services",
      locale: "en_AU",
      type: "website",
    },
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    notFound()
  }

  return (
    <main>
      <section className="border-b border-border bg-muted/35 py-14 md:py-20">
        <div className="site-container">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex flex-wrap gap-x-2 gap-y-1">
              <li>
                <Link href="/services" className="font-medium text-foreground underline-offset-4 hover:underline">
                  Services
                </Link>
              </li>
              <li aria-hidden className="text-muted-foreground/80">
                /
              </li>
              <li className="text-foreground">{service.title}</li>
            </ol>
          </nav>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary md:h-16 md:w-16">
              <ServiceIcon slug={service.slug} className="h-8 w-8 md:h-9 md:w-9" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-balance">{service.title}</h1>
              <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">{service.shortDescription}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className={cn(buttonVariants())}>
                  Request a quote
                </Link>
                <Link href="/services" className={cn(buttonVariants({ variant: "outline" }))}>
                  All services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-start lg:gap-14">
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            {service.intro.map((p, i) => (
              <p key={`intro-${i}`} className="text-base leading-relaxed text-muted-foreground md:text-[1.05rem]">
                {p}
              </p>
            ))}
            <h2 className="!mt-10 text-foreground">What this can include</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {service.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">
              Exact scope depends on the site, access, and compliance requirements — tell us what you are trying to achieve
              and we will confirm what is included in your quote.
            </p>
          </div>

          <div className="rounded-md border border-border bg-background p-5 shadow-sm md:p-6 lg:sticky lg:top-[calc(var(--site-header-height)+1.5rem)]">
            <p className="mb-3 text-xl font-bold md:text-2xl">Quick enquiry</p>
            <EnquiryForm fieldPrefix={`service-${service.slug}`} textareaClassName="min-h-28" />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/25 py-12 md:py-14">
        <div className="site-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold md:text-2xl">Not sure which service fits?</h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Many jobs touch more than one trade. Contact us with photos and a short brief — we will recommend the right
              sequence.
            </p>
          </div>
          <Link href="/contact" className={cn(buttonVariants({ className: "shrink-0" }))}>
            Contact us
          </Link>
        </div>
      </section>
    </main>
  )
}
