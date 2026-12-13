/**
 * Pacotes comerciais do Summa ERP.
 * PREÇOS: preencha `priceFrom` (R$/mês) quando a política comercial estiver definida.
 * Enquanto for null, o site mostra "sob consulta" e leva o visitante para a proposta.
 */
export type PlanKey = "essencial" | "arquitetura" | "obras" | "completo";

export type Plan = {
  key: PlanKey;
  name: string;
  tagline: string;
  forWho: string;
  includes: string[];
  priceFrom: number | null;
  highlight?: boolean;
};

export const plans: Plan[] = [
  {
    key: "essencial",
    name: "Essencial",
    tagline: "Gestão empresarial",
    forWho: "Empresas de serviço que querem financeiro, documentos e resultado sob controle.",
    includes: [
      "Financeiro com centros de custo",
      "Pix, comprovantes e conciliação bancária",
      "XML fiscal e documentos com IA",
      "DRE gerencial, aging e relatórios",
      "Pacote do contador e auditoria",
    ],
    priceFrom: null,
  },
  {
    key: "arquitetura",
    name: "Arquitetura",
    tagline: "Essencial + Arquitetura e Projetos",
    forWho: "Escritórios que querem fases, honorários e entregas ligados ao financeiro.",
    includes: ["Tudo do Essencial", "Projetos por fases e responsáveis", "Honorários no financeiro", "Pranchas e entregas", "Portal do cliente"],
    priceFrom: null,
  },
  {
    key: "obras",
    name: "Obras",
    tagline: "Essencial + SmartObra",
    forWho: "Construtoras e empresas de engenharia que querem margem por obra em tempo real.",
    includes: [
      "Tudo do Essencial",
      "Orçamento com SINAPI e composições",
      "Cronograma, Curva S e Raio-X da obra",
      "Diário de obra, equipe, ponto e EPI",
      "Empreiteiros, medições e estoque",
      "Portal do cliente",
    ],
    priceFrom: null,
    highlight: true,
  },
  {
    key: "completo",
    name: "Completo",
    tagline: "Projeto e obra num só sistema",
    forWho: "Quem projeta e executa: escritórios que constroem e construtoras com equipe de projeto.",
    includes: ["Tudo do Obras", "Tudo do Arquitetura", "Projeto e obra no mesmo cadastro", "Visão única de honorários e margem de obra"],
    priceFrom: null,
  },
];

export const planByKey = (k: string) => plans.find((p) => p.key === k);

/** Porte sugerido pelo simulador. Ajuste os limites conforme a política comercial. */
export function sizeFor(projects: number, users: number): { label: string; text: string } {
  if (projects <= 3 && users <= 5) return { label: "Pequeno porte", text: "Ideal para começar com poucas obras ou projetos simultâneos." };
  if (projects <= 15 && users <= 20) return { label: "Médio porte", text: "Várias frentes ao mesmo tempo, com equipe de escritório e de campo." };
  return { label: "Grande porte", text: "Operação com muitas obras e usuários: proposta sob medida." };
}

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
