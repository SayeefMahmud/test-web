import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { stashPages } from "@/content/stash";
import { getCaseStudySlugs } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    stashPages.support.path,
    stashPages.privacy.path,
    ...getCaseStudySlugs().map((slug) => `/projects/${slug}`),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).toString() }));
}
