export const site = {
  name: "Summa ERP",
  shortDescription: "ERP para gestão empresarial, obras e escritórios de arquitetura.",
  description:
    "Summa ERP: financeiro, obras e projetos de arquitetura num só sistema. Orçamento com SINAPI, cronograma físico-financeiro, Curva S, diário de obra, medições, centros de custo, conciliação bancária e portal do cliente.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.summaerp.com.br").replace(/\/$/, ""),
  locale: "pt_BR",
};

export type NavItem = { label: string; href: string; description?: string };

export const solutionsNav: NavItem[] = [
  { label: "Construtoras e Engenharia", href: "/solucoes/construtoras", description: "Orçamento, cronograma, medições e margem por obra." },
  { label: "Escritórios de Arquitetura", href: "/solucoes/arquitetura", description: "Fases de projeto, honorários, pranchas e entregas." },
  { label: "Gestão Empresarial", href: "/solucoes/gestao-empresarial", description: "Financeiro, centros de custo, DRE e conciliação." },
];

export const mainNav: NavItem[] = [
  { label: "Funcionalidades", href: "/funcionalidades" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Planos", href: "/planos" },
  { label: "FAQ", href: "/#faq" },
];

export const ctas = {
  primary: { label: "Agendar demonstração", href: "/demonstracao" },
  secondary: { label: "Falar com consultor" },
};
