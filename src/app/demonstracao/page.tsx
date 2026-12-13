import { Suspense } from "react";
import { CalendarCheck, Clock, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/forms/LeadForm";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Agendar demonstração",
  description: "Agende uma demonstração do Summa ERP com o seu cenário: obras, projetos de arquitetura ou gestão empresarial.",
  path: "/demonstracao",
});

const bullets = [
  { icon: CalendarCheck, title: "Com o seu cenário", text: "Mostramos o sistema com o tipo de obra, projeto ou operação que você tem." },
  { icon: Sparkles, title: "Módulos certos", text: "Você sai sabendo exatamente o que contratar e o que pode esperar." },
  { icon: Clock, title: "Plano de implantação", text: "Combinamos importação de dados, treinamento e prazos realistas." },
];

export default function DemoPage() {
  const wa = whatsappLink("Olá! Quero agendar uma demonstração do Summa ERP.");
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-24 pt-28 sm:pt-36">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_70%)]" />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">Demonstração</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">Veja o Summa ERP funcionando com a sua realidade</h1>
          <p className="mt-5 max-w-lg text-lg text-ink-300">
            Preencha os dados ao lado. Um consultor entra em contato para agendar o melhor horário, e você pode continuar a conversa pelo WhatsApp.
          </p>
          <ul className="mt-10 space-y-6">
            {bullets.map((b) => (
              <li key={b.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-300 ring-1 ring-white/10">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-medium text-white">{b.title}</p>
                  <p className="text-sm text-ink-400">{b.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-[#25D366] hover:underline">
              <MessageCircle className="h-4 w-4" /> Prefere falar agora? Chame no WhatsApp
            </a>
          )}
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-black/30 sm:p-8">
          <h2 className="text-lg font-semibold text-ink-950">Agendar demonstração</h2>
          <p className="mb-6 mt-1 text-sm text-ink-500">Leva menos de um minuto.</p>
          <Suspense fallback={<div className="h-[560px] animate-pulse rounded-xl bg-paper" />}>
            <LeadForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
