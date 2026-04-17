"use client"

import { type MouseEvent, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
]

function preventFocusOnMouseDown(e: MouseEvent) {
  if (e.button === 0) {
    e.preventDefault()
  }
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-md">
        <nav className="site-container flex h-20 items-center justify-between gap-4">
          <Link href="/" className="inline-flex shrink-0 items-center">
            <Image
              src="/devoted-logo.png"
              alt="Devoted Services"
              width={237}
              height={87}
              className="h-9 w-auto md:h-10"
              priority
            />
          </Link>

          <div className="ml-auto hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onMouseDown={preventFocusOnMouseDown}
                className="rounded-full px-3 py-2 text-base font-semibold text-foreground/80 transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+61430421184"
              className="ml-2 rounded-full px-3 py-2 text-base font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              0430&nbsp;421&nbsp;184
            </a>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "default", className: "ml-2" })}
            >
              Contact Us
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              className="relative inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-foreground"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-300",
                  mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[8px]"
                )}
              />
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-300",
                  mobileOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute block h-[2.75px] w-6 bg-current transition-all duration-300",
                  mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[8px]"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[45] flex w-full flex-col bg-background transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          mobileOpen ? "translate-y-0" : "pointer-events-none -translate-y-full"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-4 pt-24">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-border py-4 text-2xl font-bold tracking-tight text-foreground"
                onClick={closeMobile}
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+61430421184"
              className="border-b border-border py-4 text-2xl font-bold tracking-tight text-foreground"
              onClick={closeMobile}
            >
              0430&nbsp;421&nbsp;184
            </a>
          </div>
        </div>
        <div className="shrink-0 border-t border-border px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Link
            href="/contact"
            className={buttonVariants({ variant: "default", size: "lg", className: "w-full" })}
            onClick={closeMobile}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </>
  )
}
