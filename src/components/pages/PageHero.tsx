import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

export function PageHero({
  eyebrow,
  title,
  intro,
  demoHref = "/demonstracao",
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  demoHref?: string;
  crumbs?: { label: string; href: string }[];
  children?: React.ReactNode;
}) {
  const consultant = whatsappLink("Olá! Quero falar com um consultor do Summa ERP.");
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-28 sm:pt-36">
      <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <Container className={children ? "grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]" : ""}>
        <div className={children ? "" : "max-w-3xl"}>
          {crumbs && (
            <nav aria-label="Trilha" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-ink-500">
              <Link href="/" className="hover:text-white">Início</Link>
              {crumbs.map((c) => (
                <span key={c.href} className="flex items-center gap-1.5">
                  <span>/</span>
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                </span>
              ))}
            </nav>
          )}
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-300">{eyebrow}</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-ink-300">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={demoHref} size="lg" data-cta="page-demo">
              Agendar demonstração <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={consultant ?? "/demonstracao"} external={!!consultant} size="lg" variant="secondary" data-cta="page-consultor">
              Falar com consultor
            </ButtonLink>
          </div>
        </div>
        {children}
      </Container>
    </section>
  );
}
