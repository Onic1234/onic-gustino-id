import { MetadataRoute } from "next";

import { DOMAIN } from "@/common/constants/metadata";

const BASE_URL = DOMAIN;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
