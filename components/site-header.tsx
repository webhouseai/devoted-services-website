"use client"

import { type MouseEvent, type ReactNode, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { PhoneIcon } from "@heroicons/react/24/solid"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { AUDIENCES } from "@/lib/audiences"
import { SERVICES } from "@/lib/services"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const DESKTOP_NAV_MENU_WHO = "who-we-serve"
const DESKTOP_NAV_MENU_SERVICES = "services"

/** Base UI: block trigger-*clicks* from opening the menu (hover still opens); allow trigger-click to close. */
const TRIGGER_PRESS_REASON = "trigger-press" as const

const NAV_ABOUT = { href: "/#about", label: "About" }
const NAV_SERVICES = { href: "/services", label: "Services" }

/** Same hover treatment as root `<Link>` nav items; `cn` merges on top of layout-only trigger base. */
const desktopNavWhoTriggerClassName = cn(
  "rounded-md px-3 py-2 text-base font-semibold text-secondary-foreground/90",
  "transition-colors duration-200 ease-out hover:bg-white/10 hover:text-secondary-foreground",
  "visited:text-secondary-foreground/90 visited:no-underline",
  "focus:bg-transparent focus-visible:bg-transparent",
  "active:bg-transparent",
  "data-open:hover:bg-white/10 data-popup-open:hover:bg-white/10",
  "[&>svg]:text-secondary-foreground/90"
)

function preventFocusOnMouseDown(e: MouseEvent) {
  if (e.button === 0) {
    e.preventDefault()
  }
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileWhoOpen, setMobileWhoOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [desktopNavMenu, setDesktopNavMenu] = useState<string | null>(null)

  const closeMobileNav = () => {
    setMobileOpen(false)
    setMobileWhoOpen(false)
    setMobileServicesOpen(false)
  }

  /** Link-as-trigger does not always emit a controlled close; force-dismiss when that root item is clicked while open. */
  const closeDesktopMenuIfOpen = (menu: string) => {
    if (desktopNavMenu === menu) {
      setDesktopNavMenu(null)
    }
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  const handleDesktopNavMenuChange = (
    next: string | null,
    details: { reason: string; cancel: () => void }
  ) => {
    if (details.reason === TRIGGER_PRESS_REASON && next !== null) {
      details.cancel()
      return
    }
    setDesktopNavMenu(next)
  }

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-secondary text-secondary-foreground backdrop-blur-md">
        <nav className="site-container flex h-[var(--site-header-height)] min-h-[var(--site-header-height)] items-center justify-between gap-4">
          <Link href="/" className="inline-flex shrink-0 items-center">
            <Image
              src="/devoted-logo.png"
              alt="Devoted Services"
              width={316}
              height={116}
              className="h-12 w-auto md:h-16"
              priority
            />
          </Link>

          <div className="ml-auto hidden items-center gap-1 lg:flex">
            <div className="flex items-center gap-0.5">
              <NavigationMenu
                className="flex-none"
                delay={0}
                closeDelay={0}
                value={desktopNavMenu}
                onValueChange={handleDesktopNavMenuChange}
              >
                <NavigationMenuList className="gap-1">
                  <NavigationMenuItem value={DESKTOP_NAV_MENU_WHO}>
                    <NavigationMenuTrigger
                      onMouseDown={preventFocusOnMouseDown}
                      onClick={() => closeDesktopMenuIfOpen(DESKTOP_NAV_MENU_WHO)}
                      className={desktopNavWhoTriggerClassName}
                    >
                      Who we serve
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[21rem] min-w-[21rem] p-1">
                      <div className="flex max-h-[60vh] flex-col gap-0 overflow-y-auto">
                        {AUDIENCES.map((a) => (
                          <NavigationMenuLink
                            key={a.slug}
                            closeOnClick
                            render={<Link href={`/for/${a.slug}`} />}
                            className="px-3 py-2 font-semibold text-foreground/85 transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground"
                          >
                            {a.navLabel}
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem value={DESKTOP_NAV_MENU_SERVICES}>
                    <NavigationMenuTrigger
                      nativeButton={false}
                      render={<Link href={NAV_SERVICES.href} />}
                      onMouseDown={preventFocusOnMouseDown}
                      onClick={() => closeDesktopMenuIfOpen(DESKTOP_NAV_MENU_SERVICES)}
                      className={desktopNavWhoTriggerClassName}
                    >
                      {NAV_SERVICES.label}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="w-[21rem] min-w-[21rem] p-1">
                      <div className="flex max-h-[60vh] flex-col gap-0 overflow-y-auto">
                        {SERVICES.map((s) => (
                          <NavigationMenuLink
                            key={s.slug}
                            closeOnClick
                            render={<Link href={`/services/${s.slug}`} />}
                            className="px-3 py-2 font-semibold text-foreground/85 transition-colors duration-200 ease-out hover:bg-muted hover:text-foreground"
                          >
                            {s.title}
                          </NavigationMenuLink>
                        ))}
                      </div>
                      <div className="mt-1.5 mb-0.5 h-px w-full bg-border" aria-hidden />
                      <NavigationMenuLink
                        closeOnClick
                        render={<Link href={NAV_SERVICES.href} />}
                        className="flex items-center justify-between gap-3 px-3 py-2 font-semibold text-primary transition-colors duration-200 ease-out hover:bg-muted hover:text-primary"
                      >
                        View all services
                        <span aria-hidden>→</span>
                      </NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <a
                href={NAV_ABOUT.href}
                onMouseDown={preventFocusOnMouseDown}
                className="rounded-md px-3 py-2 text-base font-semibold text-secondary-foreground/90 transition-colors duration-200 ease-out hover:bg-white/10 hover:text-secondary-foreground"
              >
                {NAV_ABOUT.label}
              </a>
            </div>
            <a
              href="tel:+61430421184"
              onMouseDown={preventFocusOnMouseDown}
              className={cn(
                buttonVariants({
                  variant: "outline",
                  className:
                    "ml-4 gap-2 border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-white/35 dark:bg-transparent dark:hover:bg-white/10 [&_svg]:text-white",
                })
              )}
            >
              <PhoneIcon className="h-5 w-5 shrink-0" aria-hidden />
              <span>0430&nbsp;421&nbsp;184</span>
            </a>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "default", className: "ml-2" })}
            >
              Contact Us
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <a
              href="tel:+61430421184"
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10"
              aria-label="Call 0430 421 184"
            >
              <PhoneIcon className="h-6 w-6 shrink-0 text-white" aria-hidden />
            </a>
            <button
              type="button"
              className="relative inline-flex min-h-12 min-w-12 items-center justify-center rounded-md text-white"
              onClick={() => {
                if (mobileOpen) {
                  closeMobileNav()
                  return
                }
                setMobileOpen(true)
              }}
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
          "fixed inset-0 z-[45] flex w-full flex-col bg-secondary text-secondary-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          mobileOpen ? "translate-y-0" : "pointer-events-none -translate-y-full"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto flex w-full max-w-7xl flex-col px-5 pb-4 pt-[var(--site-header-height)]">
            <div className="border-b border-white/15">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-4 text-left"
                onClick={() => setMobileWhoOpen((open) => !open)}
                aria-expanded={mobileWhoOpen}
                aria-controls="mobile-who-we-serve-panel"
              >
                <span className="text-2xl font-bold tracking-tight text-secondary-foreground">Who we serve</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  strokeWidth={2}
                  className={cn(
                    "size-7 shrink-0 text-white/70 transition-transform duration-200",
                    mobileWhoOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <MobileNavSubpanel id="mobile-who-we-serve-panel" open={mobileWhoOpen}>
                <div className="flex flex-col gap-0">
                  {AUDIENCES.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/for/${a.slug}`}
                      className="rounded-lg px-3 py-2.5 text-lg font-semibold text-secondary-foreground transition-colors duration-200 ease-out hover:bg-white/10"
                      onClick={closeMobileNav}
                    >
                      {a.navLabel}
                    </Link>
                  ))}
                </div>
              </MobileNavSubpanel>
            </div>

            <div className="border-b border-white/15">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 py-4 text-left"
                onClick={() => setMobileServicesOpen((open) => !open)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-panel"
              >
                <span className="text-2xl font-bold tracking-tight text-secondary-foreground">{NAV_SERVICES.label}</span>
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  strokeWidth={2}
                  className={cn(
                    "size-7 shrink-0 text-white/70 transition-transform duration-200",
                    mobileServicesOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <MobileNavSubpanel id="mobile-services-panel" open={mobileServicesOpen}>
                <div className="flex flex-col gap-0">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="rounded-lg px-3 py-2.5 text-lg font-semibold text-secondary-foreground transition-colors duration-200 ease-out hover:bg-white/10"
                      onClick={closeMobileNav}
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
                <Link
                  href={NAV_SERVICES.href}
                  className="mt-5 flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-lg font-semibold text-white transition-colors duration-200 ease-out hover:bg-white/10"
                  onClick={closeMobileNav}
                >
                  View all services
                  <span aria-hidden>→</span>
                </Link>
              </MobileNavSubpanel>
            </div>
            <a
              href={NAV_ABOUT.href}
              className="border-b border-white/15 py-4 text-2xl font-bold tracking-tight text-secondary-foreground"
              onClick={closeMobileNav}
            >
              {NAV_ABOUT.label}
            </a>
            <a
              href="tel:+61430421184"
              className="flex items-center gap-3 py-4 text-2xl font-bold tracking-tight text-white"
              onClick={closeMobileNav}
            >
              <PhoneIcon className="h-7 w-7 shrink-0 text-white" aria-hidden />
              0430&nbsp;421&nbsp;184
            </a>
          </div>
        </div>
        <div className="shrink-0 px-5 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Link
            href="/contact"
            className={buttonVariants({ className: "w-full" })}
            onClick={closeMobileNav}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </>
  )
}

function MobileNavSubpanel({
  id,
  open,
  children,
}: {
  id: string
  open: boolean
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-out",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <div id={id} className={cn("pb-5", !open && "pointer-events-none")} aria-hidden={!open}>
          {children}
        </div>
      </div>
    </div>
  )
}
