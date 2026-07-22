import type { MetadataRoute } from "next";
import { DISCOVERY } from "../src/content/discovery";

export default function sitemap(): MetadataRoute.Sitemap {
  return DISCOVERY.publicRoutes.map((route) => ({
    url: new URL(route.path, `${DISCOVERY.canonicalOrigin}/`).toString(),
  }));
}
