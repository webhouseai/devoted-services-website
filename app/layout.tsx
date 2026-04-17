import { DM_Sans } from "next/font/google"
import type { Metadata } from "next"
import { GoogleTagManager } from "@next/third-parties/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-W3D2K8MP"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devotedservices.com.au"),
  title: {
    default: "Devoted Services",
    template: "%s | Devoted Services",
  },
  description:
    "Streamline your property management workflow. Comprehensive maintenance and repairs for real estate agents across Sydney — one call, one invoice, job done.",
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
      className={`${dmSans.variable} font-sans antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        {process.env.NODE_ENV === "production" && GTM_ID ? (
          <GoogleTagManager gtmId={GTM_ID} />
        ) : null}
        <ThemeProvider>
          <SiteHeader />
          <div className="flex-1 pt-20">{children}</div>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
