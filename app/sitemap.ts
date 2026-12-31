import type { MetadataRoute } from "next";
import { urlDoSite } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = urlDoSite();
  // Sem endereço público definido, não há como montar links absolutos.
  return url ? [{ url, changeFrequency: "monthly", priority: 1 }] : [];
}
