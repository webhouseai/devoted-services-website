import type { MetadataRoute } from "next"

const SITE_URL = "https://www.devotedservices.com.au"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/contact", "/privacy-policy"]
  return paths.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }))
}
