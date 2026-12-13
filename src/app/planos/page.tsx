import { Check } from "lucide-react";
import { plans, brl } from "@/content/plans";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/pages/PageHero";
import { PlanSimulator } from "@/components/sections/PlanSimulator";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Planos e simulador",
  description: "Pacotes do Summa ERP para gestão empresarial, obras e arquitetura. Simule o pacote ideal para o porte da sua empresa e receba uma proposta.",
  path: "/planos",
});

export default function PlansPage() {
  return (
    <>
      <PageHero
        eyebrow="Planos"
        title="Contrate só o que a sua operação precisa"
        intro="A gestão empresarial é a base. Obras e Arquitetura são módulos que você ativa quando fizer sentido, e o que não foi contratado nem aparece na tela."
        crumbs={[{ label: "Planos", href: "/planos" }]}
      />
      <section className="bg-white py-24">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((p) => (
              <li
                key={p.key}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-6",
                  p.highlight ? "border-brand-500 bg-ink-950 text-white shadow-2xl shadow-brand-900/30" : "border-line bg-paper/50",
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-0.5 text-xs font-medium text-white">Mais escolhido por construtoras</span>
                )}
                <p className={cn("font-mono text-[11px] uppercase tracking-widest", p.highlight ? "text-brand-300" : "text-brand-600")}>{p.tagline}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h2>
                <p className={cn("mt-2 text-sm", p.highlight ? "text-ink-300" : "text-ink-600")}>{p.forWho}</p>
                <p className="mt-5 text-lg font-semibold">{p.priceFrom ? `a partir de ${brl(p.priceFrom)}/mês` : "Sob consulta"}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {p.includes.map((i) => (
                    <li key={i} className={cn("flex gap-2 text-sm", p.highlight ? "text-ink-200" : "text-ink-700")}>
                      <Check className={cn("mt-0.5 h-4 w-4 shrink-0", p.highlight ? "text-brand-400" : "text-green-600")} /> {i}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={`/demonstracao?plano=${p.key}`} variant={p.highlight ? "primary" : "light"} className="mt-6" data-cta={`plano-${p.key}`}>
                  Receber proposta
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <PlanSimulator />
      <FaqSection />
      <FinalCta />
    </>
  );
}
