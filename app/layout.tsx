import type { Metadata } from "next"
import { GoogleTagManager } from "@next/third-parties/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-W3D2K8MP"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devotedservices.com.au"),
  title: {
    default: "Devoted Services",
    template: "%s | Devoted Services",
  },
  description:
    "Handyman, electrical, plumbing, gardens, painting, cleaning, and more — coordinated maintenance under one roof across Sydney for homes, rentals, and workplaces.",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="font-sans antialiased"
      style={{ ["--font-sans" as string]: "'Vend Sans', ui-sans-serif, system-ui, sans-serif" }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Vend+Sans:ital,wght@0,300..700;1,300..700&display=swap"
        />
      </head>
      <body className="flex min-h-svh flex-col">
        {process.env.NODE_ENV === "production" && GTM_ID ? (
          <GoogleTagManager gtmId={GTM_ID} />
        ) : null}
        <ThemeProvider>
          <SiteHeader />
          <div className="flex-1 pt-[var(--site-header-height)]">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
