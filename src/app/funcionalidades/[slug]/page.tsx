import { notFound } from "next/navigation";
import { AlertCircle, Check, Sparkles } from "lucide-react";
import { modules, moduleBySlug, statusLabel } from "@/content/modules";
import { profiles } from "@/content/profiles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Mockup } from "@/components/mockups";
import { PageHero } from "@/components/pages/PageHero";
import { ModuleCards } from "@/components/pages/ModuleCards";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/funcionalidades/[slug]">) {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) return {};
  return pageMetadata({ title: m.seoTitle, description: `${m.summary} ${m.pain}`, path: `/funcionalidades/${slug}` });
}

export default async function FeaturePage({ params }: PageProps<"/funcionalidades/[slug]">) {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) notFound();
  const related = modules.filter((x) => x.slug !== m.slug && x.segments.some((s) => m.segments.includes(s))).slice(0, 3);
  const segment = m.segments[0];
  const segName = profiles.find((p) => p.key === segment)?.tab;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: site.url },
            { "@type": "ListItem", position: 2, name: "Funcionalidades", item: `${site.url}/funcionalidades` },
            { "@type": "ListItem", position: 3, name: m.name, item: `${site.url}/funcionalidades/${m.slug}` },
          ],
        }}
      />
      <PageHero
        eyebrow={m.group}
        title={m.seoTitle}
        intro={m.summary}
        demoHref={`/demonstracao?segmento=${segment}`}
        crumbs={[
          { label: "Funcionalidades", href: "/funcionalidades" },
          { label: m.name, href: `/funcionalidades/${m.slug}` },
        ]}
      >
        {m.mockup ? <Mockup name={m.mockup} /> : undefined}
      </PageHero>

      <section className="bg-paper py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-2">
              <m.icon className="h-6 w-6 text-brand-600" />
              {m.status !== "disponivel" && <Badge tone="signal">{statusLabel[m.status]}</Badge>}
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-950">{m.name}</h2>
            <div className="mt-6 flex gap-3 rounded-xl border border-red-100 bg-red-50/60 p-4 text-sm text-red-800">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                <span className="font-semibold">A dor:</span> {m.pain}
              </p>
            </div>
            {segName && <p className="mt-6 text-sm text-ink-500">Indicado principalmente para {segName.toLowerCase()}.</p>}
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">O que o módulo faz</p>
            <ul className="mt-4 grid gap-3">
              {m.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm text-ink-800">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> {f}
                </li>
              ))}
            </ul>
            {m.upcoming && (
              <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-800">
                  <Sparkles className="h-4 w-4" /> Em breve
                </p>
                <ul className="mt-3 space-y-2">
                  {m.upcoming.map((u) => (
                    <li key={u} className="text-sm text-brand-900">
                      • {u}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-24">
          <Container>
            <SectionHeading eyebrow="Integrado com" title="Módulos que trabalham junto" />
            <div className="mt-12">
              <ModuleCards items={related} />
            </div>
          </Container>
        </section>
      )}
      <FinalCta segment={segment} />
    </>
  );
}
