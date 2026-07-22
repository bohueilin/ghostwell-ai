import type { MetadataRoute } from "next";
import { DISCOVERY } from "../src/content/discovery";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${DISCOVERY.canonicalOrigin}/sitemap.xml`,
    host: DISCOVERY.canonicalOrigin,
  };
}
