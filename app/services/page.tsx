import type { Metadata } from "next"
import Link from "next/link"
import { SERVICES } from "@/lib/services"
import { ServiceIcon } from "@/components/service-icon"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Handyman, electrical, plumbing, gardens, painting, cleaning, rubbish removal, and more — coordinated maintenance under one roof across Sydney.",
  alternates: {
    canonical: "https://www.devotedservices.com.au/services",
  },
  openGraph: {
    title: "Services | Devoted Services",
    description:
      "Explore our trade services: handyman, electrical, plumbing, lawns and gardens, painting, glass, cleaning, and more.",
    url: "https://www.devotedservices.com.au/services",
    siteName: "Devoted Services",
    locale: "en_AU",
    type: "website",
  },
}

export default function ServicesIndexPage() {
  return (
    <main className="min-h-[40vh]">
      <section className="border-b border-border bg-muted/35 py-14 md:py-20">
        <div className="site-container">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">What we do</p>
          <h1 className="mt-2 max-w-3xl text-balance">Services — everything under one roof</h1>
          <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">
            Browse our core trades below. Each page explains what we cover and how we typically run jobs — so you know what
            to expect before you get in touch.
          </p>
          <div className="mt-8">
            <Link href="/contact" className={cn(buttonVariants())}>
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="site-container">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
                  <h2 className="text-lg font-bold text-foreground">{service.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground md:text-base">{service.shortDescription}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-primary">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
