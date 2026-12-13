import { notFound } from "next/navigation";
import { Check, X } from "lucide-react";
import { solutions } from "@/content/solutions";
import { profiles } from "@/content/profiles";
import { modules, type Segment } from "@/content/modules";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Mockup } from "@/components/mockups";
import { PageHero } from "@/components/pages/PageHero";
import { ModuleCards } from "@/components/pages/ModuleCards";
import { Comparison } from "@/components/sections/Comparison";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(solutions).map((segmento) => ({ segmento }));
}

export async function generateMetadata({ params }: PageProps<"/solucoes/[segmento]">) {
  const { segmento } = await params;
  const s = solutions[segmento as Segment];
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/solucoes/${segmento}` });
}

export default async function SolutionPage({ params }: PageProps<"/solucoes/[segmento]">) {
  const { segmento } = await params;
  const s = solutions[segmento as Segment];
  const p = profiles.find((x) => x.key === segmento);
  if (!s || !p) notFound();
  const related = modules.filter((m) => m.segments.includes(s.segment));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: site.url },
            { "@type": "ListItem", position: 2, name: p.tab, item: `${site.url}/solucoes/${segmento}` },
          ],
        }}
      />
      <PageHero eyebrow={s.eyebrow} title={s.h1} intro={s.intro} demoHref={`/demonstracao?segmento=${segmento}`} crumbs={[{ label: p.tab, href: `/solucoes/${segmento}` }]}>
        <Mockup name={p.mockup} />
      </PageHero>

      <section className="bg-paper py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading align="left" eyebrow="O problema" title="O que trava a operação hoje" />
            <ul className="mt-8 space-y-4">
              {p.pains.map((pain) => (
                <li key={pain} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-ink-700">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-red-500" /> {pain}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading align="left" eyebrow="Com o Summa ERP" title="O que muda na prática" />
            <ul className="mt-8 space-y-4">
              {p.gains.map((g) => (
                <li key={g.title} className="flex gap-3 rounded-xl border border-brand-100 bg-white p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <span>
                    <span className="block font-semibold text-ink-950">{g.title}</span>
                    <span className="mt-0.5 block text-sm text-ink-600">{g.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-24">
        <Container>
          <SectionHeading eyebrow="Módulos" title={`Módulos para ${p.tab.toLowerCase()}`} description="Clique em um módulo para ver tudo o que ele faz." />
          <div className="mt-12">
            <ModuleCards items={related} />
          </div>
        </Container>
      </section>

      <Comparison />
      <FaqSection />
      <FinalCta title={s.ctaTitle} segment={segmento} />
    </>
  );
}
