import Link from "next/link"
import Image from "next/image"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { AUDIENCES } from "@/lib/audiences"

function PhoneIcon() {
  return <HugeiconsIcon icon={Call02Icon} strokeWidth={2.2} className="h-5 w-5" aria-hidden />
}

function MailIcon() {
  return <HugeiconsIcon icon={Mail01Icon} strokeWidth={2.2} className="h-5 w-5" aria-hidden />
}

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function SiteFooter() {
  return (
    <footer className="w-full bg-secondary text-secondary-foreground">
      <div className="site-container pt-14 pb-8 md:pt-16">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="flex flex-col">
            <div className="mb-7 inline-flex w-fit items-center gap-3">
              <Image
                src="/devoted-logo.png"
                alt="Devoted Services"
                width={316}
                height={116}
                className="h-12 w-auto brightness-0 invert md:h-16"
              />
            </div>

            <p className="max-w-md leading-7 text-white/90">
              All-in-one trades and property maintenance across Sydney, coordinated by one team.
            </p>

            <div className="mt-10 flex flex-col gap-4 font-medium text-white/95">
              <a href="tel:+61430421184" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">
                <PhoneIcon />
                0430 421 184
              </a>
              <a
                href="mailto:support@devotedservices.com.au"
                className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white"
              >
                <MailIcon />
                support@devotedservices.com.au
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-10 sm:flex-row sm:gap-16 lg:justify-end lg:gap-20">
            <div className="flex flex-col gap-4 lg:min-w-[9rem]">
              <p className="font-semibold text-white">Company</p>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-medium leading-[1.35] text-white/95 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-semibold text-white">Who we serve</p>
              {AUDIENCES.map((a) => (
                <Link
                  key={a.slug}
                  href={`/for/${a.slug}`}
                  className="font-medium leading-[1.35] text-white/95 transition-colors hover:text-white"
                >
                  {a.navLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/15">
        <div className="site-container flex flex-col items-start gap-4 pt-5 pb-8 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span>
              © {new Date().getFullYear()} Devoted Services. All rights reserved.
            </span>
            <a
              href="https://www.webhouse.com.au/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Website by Webhouse
            </a>
          </p>
          <Link href="/privacy-policy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
