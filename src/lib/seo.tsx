import type { Metadata } from "next";
import { site } from "./site";

/** JSON-LD seguro: escapa "<" para evitar injeção de HTML. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: "Summa ERP: ERP para obras, arquitetura e gestão empresarial" };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: "website", locale: site.locale, siteName: site.name, images: [ogImage] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [ogImage.url] },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: site.description,
  url: site.url,
  inLanguage: "pt-BR",
};
