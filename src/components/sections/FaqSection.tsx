import { Plus } from "lucide-react";
import { faqs } from "@/content/faq";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/lib/seo";

/** FAQ com <details> nativo: acessível, funciona sem JavaScript e é lido pelo Google. */
export function FaqSection() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          align="left"
          eyebrow="Perguntas frequentes"
          title="Implantação, migração e o dia a dia"
          description="Não achou sua dúvida? Fale com um consultor e receba uma resposta para o seu cenário."
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left font-medium text-ink-950 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="mt-0.5 h-5 w-5 shrink-0 text-ink-400 transition group-open:rotate-45 group-open:text-brand-600" />
              </summary>
              <p className="mt-3 pr-10 text-sm leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
