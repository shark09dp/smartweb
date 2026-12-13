import { CalendarCheck, Database, GraduationCap, LineChart } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { icon: CalendarCheck, title: "Demonstração no seu cenário", text: "Mostramos o Summa ERP com o tipo de obra, projeto ou operação que você tem hoje, e definimos os módulos certos." },
  { icon: Database, title: "Configuração e migração", text: "Cadastros, plano de contas e centros de custo configurados. Tabelas SINAPI, extratos e XMLs importados por arquivo." },
  { icon: GraduationCap, title: "Treinamento por perfil", text: "Engenharia, financeiro e gestão aprendem só o que vão usar. Diário de obra treinado direto no celular." },
  { icon: LineChart, title: "Operação e evolução", text: "Primeiras obras e projetos rodando no sistema, com acompanhamento até a equipe ganhar autonomia." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Da demonstração à operação, em quatro passos"
          description="Implantação guiada para a sua equipe usar o sistema de verdade, e não abandonar na segunda semana."
        />
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="relative h-full rounded-2xl border border-line p-6">
                <span className="font-mono text-5xl font-semibold text-ink-950/[0.07]">0{i + 1}</span>
                <s.icon className="absolute right-6 top-6 h-6 w-6 text-brand-600" />
                <p className="mt-4 text-lg font-semibold tracking-tight text-ink-950">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
