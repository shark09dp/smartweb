import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCta({
  title = "Veja a margem das suas obras em tempo real, numa demonstração guiada.",
  segment,
}: {
  title?: string;
  segment?: string;
}) {
  const consultant = whatsappLink("Olá! Quero falar com um consultor do Summa ERP.");
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 py-24">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <Container className="text-center">
        <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-300">Sem compromisso. Mostramos o sistema com um cenário parecido com o seu.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={segment ? `/demonstracao?segmento=${segment}` : "/demonstracao"} size="lg" data-cta="final-demo">
            Agendar demonstração <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={consultant ?? "/demonstracao"} external={!!consultant} size="lg" variant="secondary" data-cta="final-consultor">
            Falar com consultor
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
