import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/departments",
  "/doctors",
  "/services",
  "/insurance",
  "/blog",
  "/careers",
  "/faq",
  "/contact",
  "/appointment",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://zainhospital.com";

  return ["en", "ur"].flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      changeFrequency: "weekly",
      priority: route === "" ? 1 : 0.8,
    })),
  );
}
