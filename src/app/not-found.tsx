import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate bg-ink-950 pb-32 pt-40">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10" />
      <Container className="text-center">
        <p className="font-mono text-sm text-brand-300">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Esta página não está na planta</h1>
        <p className="mt-4 text-ink-400">O endereço pode ter mudado. Volte ao início ou fale com a gente.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/">Ir para o início</ButtonLink>
          <ButtonLink href="/demonstracao" variant="secondary">
            Agendar demonstração
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
