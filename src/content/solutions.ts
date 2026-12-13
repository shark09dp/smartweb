import type { Segment } from "./modules";

export type Solution = {
  segment: Segment;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  ctaTitle: string;
};

export const solutions: Record<Segment, Solution> = {
  construtoras: {
    segment: "construtoras",
    metaTitle: "ERP para construtoras e empresas de engenharia",
    metaDescription:
      "ERP para construtoras com orçamento SINAPI, cronograma físico-financeiro, Curva S, diário de obra, medições de empreiteiros e margem por obra em tempo real.",
    eyebrow: "Construtoras e engenharia",
    h1: "ERP para construtoras que querem saber a margem de cada obra hoje",
    intro:
      "Do orçamento com SINAPI ao custo realizado no centro de custo da obra. Cronograma, Curva S, diário de obra, equipe, empreiteiros e financeiro no mesmo sistema, com alerta de atraso antes de virar prejuízo.",
    ctaTitle: "Veja o Raio-X de uma obra parecida com a sua.",
  },
  arquitetura: {
    segment: "arquitetura",
    metaTitle: "Sistema de gestão para escritório de arquitetura",
    metaDescription:
      "Software para escritórios de arquitetura: projetos por fases, honorários ligados ao financeiro, pranchas, entregas, portal do cliente e passagem do projeto para a obra.",
    eyebrow: "Escritórios de arquitetura",
    h1: "Gestão para escritórios de arquitetura, do estudo preliminar à entrega",
    intro:
      "Projetos organizados por fases, honorários que viram contas a receber, pranchas e entregas registradas. Se o escritório também executa, o mesmo cadastro leva o projeto para a obra.",
    ctaTitle: "Veja seus projetos, fases e honorários num só painel.",
  },
  "gestao-empresarial": {
    segment: "gestao-empresarial",
    metaTitle: "ERP de gestão empresarial com financeiro e centros de custo",
    metaDescription:
      "ERP com financeiro por centro de custo, Pix, conciliação bancária OFX, importação de XML de NF-e e NFS-e, leitura de documentos com IA, DRE gerencial e pacote do contador.",
    eyebrow: "Gestão empresarial",
    h1: "Financeiro, documentos e resultado da empresa num ERP só",
    intro:
      "Contas a pagar e receber por centro de custo, Pix com QR Code, conciliação bancária, XML fiscal sem digitação e DRE gerencial. Para empresas de serviço que querem decidir com números do dia, não do mês passado.",
    ctaTitle: "Veja o resultado da sua empresa sem esperar o fechamento.",
  },
};
