import { ChevronRightIcon } from "@heroicons/react/24/solid"
import type { Metadata } from "next"
import Link from "next/link"
import { EnquiryForm } from "@/components/enquiry-form"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Devoted Services for maintenance, repairs and property care for real estate agents across Sydney — one call, one invoice.",
  path: "/contact",
  image: "/banner-1.jpg",
})

export default function ContactPage() {
  return (
    <main className="min-h-[40vh]">
      <section className="relative overflow-hidden bg-secondary text-white">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/banner-1.jpg')" }}
          aria-hidden
        />
        <div className="hero-gradient-r" aria-hidden />

        <div className="site-container relative grid min-h-[28rem] items-center gap-8 py-14 md:min-h-[32rem] md:grid-cols-[1.2fr_0.8fr] md:gap-16 md:py-20">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-white/80 md:mb-5"
            >
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span className="inline-flex items-center text-white/65" aria-hidden>
                <ChevronRightIcon className="size-3.5" />
              </span>
              <span className="text-white">Contact</span>
            </nav>
            <h1 className="text-balance text-white">Contact Devoted Services</h1>
            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Tell us about the job, access, and portfolio — we will confirm scope, timing, and a clear itemised quote.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <div className="rounded-md border border-white/20 bg-white/10 px-4 py-4 shadow-sm backdrop-blur-sm sm:min-w-[min(100%,17rem)] sm:flex-1">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase">Phone</p>
                <a
                  href="tel:+61430421184"
                  className="mt-2 block text-xl font-bold tracking-tight text-white underline-offset-2 transition-colors hover:text-white hover:underline md:text-2xl"
                >
                  0430 421 184
                </a>
                <p className="mt-2 text-sm leading-snug text-white/75">Speak with our team about your maintenance needs.</p>
              </div>
              <div className="rounded-md border border-white/20 bg-white/10 px-4 py-4 shadow-sm backdrop-blur-sm sm:min-w-[min(100%,17rem)] sm:flex-1">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase">Email</p>
                <a
                  href="mailto:support@devotedservices.com.au"
                  className="mt-2 block break-words text-xl font-bold tracking-tight text-white underline-offset-2 transition-colors hover:text-white hover:underline md:text-2xl"
                >
                  support@devotedservices.com.au
                </a>
                <p className="mt-2 text-sm leading-snug text-white/75">Send photos and job details for a faster response.</p>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-border bg-white p-5 text-foreground shadow-xl md:p-6">
            <p className="mb-3 text-2xl font-bold text-foreground md:text-3xl">Enquire now</p>
            <EnquiryForm fieldPrefix="contact-hero" textareaClassName="min-h-28" />
          </div>
        </div>
      </section>
    </main>
  )
}
