import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllPosts, getAllServices } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/chi-sono",
    "/studio",
    "/servizi",
    "/blog",
    "/faq",
    "/contatti",
    "/richiesta-appuntamento",
    "/privacy",
    "/cookie"
  ];

  const serviceRoutes = getAllServices().map((service) => `/servizi/${service.slug}`);
  const blogRoutes = getAllPosts().map((post) => `/blog/${post.slug}`);

  const urls = [...staticRoutes, ...serviceRoutes, ...blogRoutes];

  return urls.map((url) => ({
    url: `${base}${url}`,
    lastModified: new Date()
  }));
}
