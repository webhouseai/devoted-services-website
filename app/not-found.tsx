import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-secondary text-white">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/banner-2.jpg')",
        }}
        aria-hidden
      />
      <div className="hero-gradient-b" aria-hidden />

      <section className="site-container relative flex min-h-[68vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/75">404 Not Found</p>
        <h1 className="mt-3 max-w-4xl text-white">Page not found</h1>
        <p className="mt-4 max-w-2xl text-base text-white/85 md:text-lg">
          The page you are looking for does not exist or has moved. Head back to the homepage to continue browsing.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ size: "lg" }), "bg-white text-secondary hover:bg-white/90")}>
            Return home
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15"
            )}
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  )
}
