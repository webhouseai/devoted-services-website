import type { MetadataRoute } from "next"
import { getAllAudienceSlugs } from "@/lib/audiences"
import { getAllServiceSlugs } from "@/lib/services"

const SITE_URL = "https://www.devotedservices.com.au"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/contact", "/privacy-policy", "/services", "/thank-you"]

  const audiencePaths = getAllAudienceSlugs().map((slug) => `/for/${slug}`)
  const servicePaths = getAllServiceSlugs().map((slug) => `/services/${slug}`)

  const paths = [...staticPaths, ...audiencePaths, ...servicePaths]

  return paths.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services/") || path.startsWith("/for/") ? 0.75 : 0.6,
  }))
}
