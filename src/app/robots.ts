
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://parnil.com.np/sitemap.xml",
    host: "https://parnil.com.np",
  };
}

