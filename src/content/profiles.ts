import { Building2, PencilRuler, Briefcase, type LucideIcon } from "lucide-react";
import type { Segment } from "./modules";

export type MockupKey = "dashboard" | "schedule" | "scurve" | "cashflow" | "budget" | "architecture";

export type Profile = {
  key: Segment;
  tab: string;
  icon: LucideIcon;
  headline: string;
  description: string;
  pains: string[];
  gains: { title: string; text: string }[];
  sees: string[];
  mockup: MockupKey;
  href: string;
};

export const profiles: Profile[] = [
  {
    key: "construtoras",
    tab: "Construtoras e Engenharia",
    icon: Building2,
    headline: "Saiba quanto cada obra está dando de lucro hoje, não no fim da obra.",
    description:
      "Orçamento, cronograma, equipe, empreiteiros e despesas caem no centro de custo da obra. O Raio-X mostra desvio de prazo e de custo em segundos.",
    pains: [
      "Orçamento em planilha que não conversa com o custo real",
      "Atraso descoberto só quando já virou prejuízo",
      "Medição de empreiteiro paga sem conferência",
      "Cliente ligando toda semana para saber da obra",
    ],
    gains: [
      { title: "Margem em tempo real", text: "Custo realizado soma equipe, medições e despesas vinculadas ao centro de custo da obra." },
      { title: "Previsto x realizado", text: "A linha de base fica preservada. Desvios são calculados, nunca sobrescritos." },
      { title: "Campo conectado", text: "Diário de obra, ponto e EPI pelo celular alimentam o escritório no mesmo dia." },
    ],
    sees: ["Margem por obra", "Avanço físico ponderado", "Dias de atraso por etapa", "Curva S previsto x realizado"],
    mockup: "dashboard",
    href: "/solucoes/construtoras",
  },
  {
    key: "arquitetura",
    tab: "Escritórios de Arquitetura",
    icon: PencilRuler,
    headline: "Projetos, honorários e entregas sob controle, fase por fase.",
    description:
      "Organize cada projeto pelas fases de projeto, acompanhe honorários contra o financeiro e, se o escritório também executa, leve o projeto para a obra sem recadastrar nada.",
    pains: [
      "Honorário que não cobre as horas gastas na fase",
      "Pranchas e revisões espalhadas em pastas e e-mails",
      "Financeiro do escritório separado dos projetos",
      "Retrabalho ao passar do projeto para a execução",
    ],
    gains: [
      { title: "Fases e responsáveis", text: "Cada projeto com fases, prazos e responsáveis, do levantamento ao executivo." },
      { title: "Honorários no financeiro", text: "Parcelas de honorários viram contas a receber com centro de custo do projeto." },
      { title: "Projeto e obra juntos", text: "Escritórios que executam usam o mesmo cadastro para projeto e obra." },
    ],
    sees: ["Status por fase", "Honorários recebidos x a receber", "Entregas ao cliente", "Pranchas por projeto"],
    mockup: "architecture",
    href: "/solucoes/arquitetura",
  },
  {
    key: "gestao-empresarial",
    tab: "Gestão Empresarial",
    icon: Briefcase,
    headline: "Financeiro, documentos e resultado da empresa num só lugar.",
    description:
      "Contas a pagar e receber com centro de custo, Pix, conciliação bancária, XML fiscal sem digitação e DRE gerencial. Para empresas de serviço que querem sair das planilhas.",
    pains: [
      "Resultado do mês só aparece quando o contador fecha",
      "Horas digitando nota fiscal e boleto",
      "Conciliação bancária feita na mão",
      "Ninguém sabe qual cliente dá lucro",
    ],
    gains: [
      { title: "Conciliação em minutos", text: "Importe o extrato OFX ou CSV. O sistema sugere o título e uma pessoa confirma." },
      { title: "Sem digitação", text: "XML de NF-e e NFS-e entram direto. A IA lê documentos e tudo passa por aprovação." },
      { title: "Resultado do mês", text: "DRE gerencial, aging e lucratividade por cliente sem esperar o fechamento contábil." },
    ],
    sees: ["Fluxo de caixa", "DRE gerencial", "Aging da carteira", "Lucratividade por cliente"],
    mockup: "cashflow",
    href: "/solucoes/gestao-empresarial",
  },
];
