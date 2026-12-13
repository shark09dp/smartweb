import type { MetadataRoute } from "next";
import { modules } from "@/content/modules";
import { solutions } from "@/content/solutions";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/funcionalidades", priority: 0.9 },
    { path: "/planos", priority: 0.8 },
    { path: "/demonstracao", priority: 0.8 },
    ...Object.keys(solutions).map((s) => ({ path: `/solucoes/${s}`, priority: 0.9 })),
    ...modules.map((m) => ({ path: `/funcionalidades/${m.slug}`, priority: 0.7 })),
    { path: "/privacidade", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${site.url}${p.path}`, changeFrequency: "monthly", priority: p.priority }));
}
