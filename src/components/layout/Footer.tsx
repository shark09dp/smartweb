import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { solutionsNav } from "@/lib/site";
import { modules } from "@/content/modules";
import { whatsappDisplay, whatsappLink } from "@/lib/whatsapp";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  const waHref = whatsappLink();
  return (
    <footer className="border-t border-white/10 bg-ink-950 text-ink-400">
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Gestão empresarial, obras e projetos de arquitetura num único sistema. Do orçamento ao fluxo de caixa, com margem por obra em tempo real.
          </p>
          {waHref && (
            <p className="mt-5 text-sm">
              <span className="text-ink-500">WhatsApp comercial: </span>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="font-medium text-white transition hover:text-brand-300">
                {whatsappDisplay}
              </a>
            </p>
          )}
        </div>
        <FooterCol title="Soluções" links={solutionsNav.map((s) => ({ label: s.label, href: s.href }))} />
        <FooterCol
          title="Funcionalidades"
          links={modules.slice(0, 6).map((m) => ({ label: m.name, href: `/funcionalidades/${m.slug}` }))}
        />
        <FooterCol
          title="Empresa"
          links={[
            { label: "Planos e simulador", href: "/planos" },
            { label: "Agendar demonstração", href: "/demonstracao" },
            { label: "Perguntas frequentes", href: "/#faq" },
            { label: "Política de privacidade", href: "/privacidade" },
          ]}
        />
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Summa ERP. Todos os direitos reservados.</p>
          <p className="font-mono">Feito para quem constrói, projeta e gere.</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
