import { Check, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows = [
  { topic: "Custo da obra", before: "Somado à mão, no fim do mês", after: "Custo realizado atualizado a cada lançamento" },
  { topic: "Orçamento x cronograma", before: "Arquivos separados que não se falam", after: "Cronograma gerado do orçamento aprovado" },
  { topic: "Atrasos", before: "Descobertos quando viram prejuízo", after: "Alerta automático com os dias de atraso" },
  { topic: "Previsto x realizado", before: "Linha de base sobrescrita a cada ajuste", after: "Linha de base preservada e Curva S" },
  { topic: "Notas e boletos", before: "Digitados um a um", after: "XML importado e documentos lidos por IA, com aprovação" },
  { topic: "Conciliação bancária", before: "Extrato conferido linha a linha", after: "Sugestão automática, uma pessoa confirma" },
  { topic: "Cliente da obra", before: "Ligações e grupos de WhatsApp", after: "Portal com a sua marca, sem expor custos" },
  { topic: "Projeto e obra", before: "Recadastro ao passar para a execução", after: "Mesmo cadastro para projeto e obra" },
  { topic: "Controle e segurança", before: "Planilha editável por qualquer um", after: "Perfis de acesso e auditoria das ações críticas" },
];

export function Comparison() {
  return (
    <section id="comparacao" className="bg-paper py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Comparação"
          title="Planilhas e sistemas fragmentados x Summa ERP integrado"
          description="O custo de não integrar aparece em retrabalho, decisões atrasadas e margem que some sem ninguém perceber."
        />
        <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-2xl border border-line bg-white">
          <div className="grid grid-cols-[1fr] border-b border-line bg-paper/60 text-sm font-semibold sm:grid-cols-[0.8fr_1fr_1fr]">
            <span className="hidden px-6 py-4 text-ink-500 sm:block">Tema</span>
            <span className="hidden px-6 py-4 text-ink-500 sm:block">Planilhas e sistemas fragmentados</span>
            <span className="hidden bg-ink-950 px-6 py-4 text-white sm:block">Summa ERP integrado</span>
          </div>
          <ul>
            {rows.map((r) => (
              <li key={r.topic} className="grid border-b border-line last:border-0 sm:grid-cols-[0.8fr_1fr_1fr]">
                <span className="px-6 pt-4 text-sm font-semibold text-ink-950 sm:py-4">{r.topic}</span>
                <span className="flex gap-2 px-6 py-2 text-sm text-ink-500 sm:py-4">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                  {r.before}
                </span>
                <span className="flex gap-2 bg-brand-50/50 px-6 pb-4 pt-2 text-sm font-medium text-ink-900 sm:py-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                  {r.after}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
