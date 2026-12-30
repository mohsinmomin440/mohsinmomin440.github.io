import type { MetadataRoute } from "next";
import { me, nav } from "@/data/site";

export const dynamic = "force-static";

// Stays empty until `url` is set in src/data/site.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return me.url ? nav.map(({ href }) => ({ url: new URL(href, me.url).href })) : [];
}
