import { Calculator, CalendarRange, HardHat, Landmark, Wallet, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { icon: Calculator, title: "Orçamento", text: "SINAPI e composições próprias. A versão aprovada vira a linha de base." },
  { icon: CalendarRange, title: "Cronograma", text: "Gerado do orçamento, com pesos e datas por etapa." },
  { icon: HardHat, title: "Canteiro", text: "Diário de obra, equipe, medições e materiais registrados no dia." },
  { icon: Landmark, title: "Centro de custo", text: "Todo custo novo se vincula à obra, sem digitação dupla." },
  { icon: Wallet, title: "Financeiro", text: "Contas, Pix, conciliação e fechamento de período." },
  { icon: BarChart3, title: "Resultado", text: "Margem por obra, Curva S, DRE e lucratividade por cliente." },
];

export function IntegrationFlow() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 opacity-70" />
      <Container>
        <SectionHeading
          dark
          eyebrow="O fio que liga tudo"
          title="Do orçamento ao resultado, sem planilha no meio do caminho"
          description="O planejado fica preservado, o realizado é apontado no dia, e o desvio aparece sozinho. É isso que um ERP integrado entrega e um sistema fragmentado não consegue."
        />
        <ol className="relative mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="relative h-full rounded-2xl border border-white/10 bg-ink-900/80 p-5 backdrop-blur">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-ink-800 text-brand-300 ring-1 ring-white/10">
                  <s.icon className="h-6 w-6" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 font-mono text-[11px] text-white">
                    {i + 1}
                  </span>
                </span>
                <p className="mt-5 font-semibold text-white">{s.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
