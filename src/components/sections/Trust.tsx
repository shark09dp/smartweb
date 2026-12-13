import { ShieldCheck, Users, FileClock, Lock, EyeOff } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: ShieldCheck, title: "Dados isolados por empresa", text: "Cada empresa só enxerga os próprios dados, em todas as telas e relatórios." },
  { icon: Users, title: "Perfis de acesso", text: "Administrador, engenheiro, financeiro e somente leitura." },
  { icon: FileClock, title: "Auditoria", text: "Baixas, estornos, exclusões e configurações ficam registradas." },
  { icon: EyeOff, title: "Portal sem dados internos", text: "O cliente nunca vê custo, BDI ou margem." },
  { icon: Lock, title: "LGPD", text: "Consentimento para mensagens e tratamento de dados conforme a lei." },
];

export function Trust() {
  return (
    <section className="border-y border-line bg-paper py-16">
      <Container>
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">Segurança e controle desde a base</p>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((it) => (
            <li key={it.title} className="flex gap-3 lg:flex-col">
              <it.icon className="h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <p className="text-sm font-semibold text-ink-950">{it.title}</p>
                <p className="mt-1 text-sm text-ink-600">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
