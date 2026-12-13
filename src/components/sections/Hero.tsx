import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { HeroPreview } from "./HeroPreview";
import { ctas } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const proof = ["Orçamento com SINAPI", "Curva S e previsto x realizado", "Diário de obra no celular", "Conciliação bancária", "Portal do cliente"];

export function Hero() {
  const consultant = whatsappLink("Olá! Quero falar com um consultor do Summa ERP.");
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-28 sm:pt-36 lg:pb-28">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-300 ring-1 ring-white/10">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            ERP para obras, arquitetura e gestão
          </p>
          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]">
            A margem de cada obra em tempo real.{" "}
            <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent">E a empresa inteira no mesmo sistema.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-300">
            O Summa ERP une orçamento, cronograma físico-financeiro, diário de obra, medições e financeiro com centros de custo. Feito para
            construtoras, escritórios de arquitetura e empresas que querem parar de depender de planilhas.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={ctas.primary.href} size="lg" data-cta="hero-demo">
              {ctas.primary.label} <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={consultant ?? "/demonstracao"} external={!!consultant} size="lg" variant="secondary" data-cta="hero-consultor">
              {ctas.secondary.label}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-400">
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-400" /> {p}
              </li>
            ))}
          </ul>
        </div>
        <HeroPreview />
      </Container>
    </section>
  );
}
