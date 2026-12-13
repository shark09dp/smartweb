import type { MockupKey } from "./profiles";
import {
  Calculator,
  CalendarRange,
  ClipboardList,
  HardHat,
  Handshake,
  Boxes,
  Wallet,
  FileScan,
  MonitorSmartphone,
  PencilRuler,
  MessagesSquare,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export type Segment = "construtoras" | "arquitetura" | "gestao-empresarial";
export type ModuleStatus = "disponivel" | "beta" | "em-breve";

export type Module = {
  slug: string;
  name: string;
  icon: LucideIcon;
  group: "Planejamento" | "Execução" | "Gestão" | "Relacionamento";
  summary: string;
  /** Título de SEO da página da funcionalidade */
  seoTitle: string;
  pain: string;
  features: string[];
  segments: Segment[];
  status: ModuleStatus;
  upcoming?: string[];
  mockup?: MockupKey;
};

export const modules: Module[] = [
  {
    slug: "orcamento-de-obras",
    mockup: "budget",
    name: "Orçamentos e Composições",
    icon: Calculator,
    group: "Planejamento",
    seoTitle: "Software de orçamento de obras com SINAPI e composições próprias",
    summary: "Importe a tabela SINAPI, monte composições próprias e gere o cronograma direto do orçamento aprovado.",
    pain: "Orçamento em planilha não conversa com o cronograma nem com o custo real, e cada versão vira um arquivo diferente.",
    features: [
      "Importação da tabela SINAPI (.xlsx) ou de qualquer tabela de preços em CSV",
      "Composições próprias com insumos, mão de obra e equipamentos",
      "Custo estimado e valor contratado (com BDI) separados e sempre identificados",
      "Versões de orçamento: o aprovado fica travado, mudanças geram nova versão",
      "Geração do cronograma a partir do orçamento, com prévia antes de aplicar",
      "Proposta comercial para o cliente, sem expor custo, BDI ou margem",
    ],
    segments: ["construtoras"],
    status: "disponivel",
  },
  {
    slug: "cronograma-fisico-financeiro",
    mockup: "scurve",
    name: "Cronograma Físico-Financeiro e Curva S",
    icon: CalendarRange,
    group: "Planejamento",
    seoTitle: "Cronograma físico-financeiro de obra com Curva S e previsto x realizado",
    summary: "Etapas com peso, avanço físico ponderado, alertas de atraso em dias e Curva S de previsto x realizado.",
    pain: "Ninguém sabe se a obra está adiantada ou atrasada até o problema aparecer no caixa.",
    features: [
      "Catálogo de etapas padrão da construção civil, mais etapas livres",
      "Peso por etapa e avanço físico global ponderado",
      "Linha de base preservada: o planejado nunca é sobrescrito pelo realizado",
      "Alerta automático de etapa atrasada, com os dias de atraso",
      "Curva S física e financeira, previsto x realizado mês a mês",
      "Indicadores de valor agregado para projetar o custo final",
    ],
    segments: ["construtoras"],
    status: "disponivel",
  },
  {
    slug: "diario-de-obra-rdo",
    name: "Diário de Obra (RDO)",
    icon: ClipboardList,
    group: "Execução",
    seoTitle: "Diário de obra (RDO) online pelo celular",
    summary: "Clima, efetivo, ocorrências e fotos registrados do canteiro, pelo celular ou tablet.",
    pain: "O diário em papel se perde, chega atrasado e não serve de prova quando surge um conflito.",
    features: [
      "Registro diário com clima, efetivo, atividades e ocorrências",
      "Fotos do canteiro anexadas ao dia",
      "Telas pensadas para celular e tablet",
      "Histórico por obra para auditoria e para o cliente",
    ],
    segments: ["construtoras"],
    status: "disponivel",
  },
  {
    slug: "medicoes-e-empreiteiros",
    mockup: "dashboard",
    name: "Contratos, Empreiteiros e Medições",
    icon: Handshake,
    group: "Execução",
    seoTitle: "Controle de medições de empreiteiros e obras por administração",
    summary: "Medições de empreiteiros, demonstrativos de despesas para obras por administração e recibos numerados.",
    pain: "Medição paga sem conferência e reembolso de despesas cobrado em planilha manual.",
    features: [
      "Cadastro de empreiteiros e medições por obra",
      "Medições entram automaticamente no custo realizado da obra",
      "Demonstrativo de despesas para obras por administração, com taxa de administração",
      "Cobrança gerada por natureza: reembolso, fornecimento próprio e taxa",
      "Recibos de cobrança e de quitação com numeração por empresa",
    ],
    segments: ["construtoras"],
    status: "disponivel",
  },
  {
    slug: "equipe-e-seguranca",
    mockup: "schedule",
    name: "Equipe, Ponto e Segurança do Trabalho",
    icon: HardHat,
    group: "Execução",
    seoTitle: "Gestão de equipe de obra, ponto, EPI e treinamentos",
    summary: "Alocação de equipe por obra, ponto diário, fichas de EPI e treinamentos que bloqueiam alocação irregular.",
    pain: "Funcionário sem treinamento em dia trabalhando no canteiro é risco jurídico e de acidente.",
    features: [
      "Alocação de equipe, diárias e terceiros por obra",
      "Custo da equipe entra no custo realizado da obra",
      "Ponto por pessoa, obra e dia",
      "Ficha de EPI que impede a entrega com certificado de aprovação vencido",
      "Treinamentos e documentos de conformidade que podem bloquear a alocação",
      "Responsáveis técnicos e equipamentos locados por obra",
    ],
    segments: ["construtoras"],
    status: "disponivel",
  },
  {
    slug: "suprimentos-e-estoque",
    name: "Suprimentos, Estoque e Cotação",
    icon: Boxes,
    group: "Execução",
    seoTitle: "Controle de estoque de obra, curva ABC e cotação com fornecedores",
    summary: "Itens e saldos, saídas para a obra, devoluções e Curva ABC de insumos. Cotação online com fornecedores em breve.",
    pain: "Material some do canteiro e ninguém sabe quanto de cada insumo pesa no custo da obra.",
    features: [
      "Cadastro de itens com saldos por local",
      "Movimentações de entrada, saída para obra e devolução",
      "Curva ABC dos insumos que mais pesam no custo",
    ],
    upcoming: [
      "Cotação online: fornecedores respondem por link seguro, sem login",
      "Mapa de cotação com menor preço e melhor prazo por item",
      "Ordem de compra que gera a conta a pagar no centro de custo da obra",
    ],
    segments: ["construtoras", "gestao-empresarial"],
    status: "disponivel",
  },
  {
    slug: "financeiro-e-centros-de-custo",
    mockup: "cashflow",
    name: "Financeiro e Centros de Custo",
    icon: Wallet,
    group: "Gestão",
    seoTitle: "Sistema financeiro com centros de custo, Pix e conciliação bancária",
    summary: "Contas a pagar e receber por centro de custo, Pix com QR Code, conciliação bancária e fechamento de período.",
    pain: "O financeiro não sabe quanto cada obra ou cliente realmente deu de lucro.",
    features: [
      "Contas a pagar e a receber com centro de custo e competência",
      "Pix com QR Code e copia-e-cola gerados pelo sistema, com o valor calculado no servidor",
      "Baixa com comprovante anexado, opcionalmente obrigatório",
      "Conciliação bancária por extrato OFX ou CSV, com sugestão automática",
      "Saldos, transferências entre contas e fechamento de período",
      "Plano de contas e centros de custo configuráveis",
    ],
    segments: ["construtoras", "arquitetura", "gestao-empresarial"],
    status: "disponivel",
  },
  {
    slug: "documentos-e-xml-fiscal",
    name: "Centro de Documentos, XML Fiscal e IA",
    icon: FileScan,
    group: "Gestão",
    seoTitle: "Importação de XML de NF-e e NFS-e e leitura de documentos com IA",
    summary: "Importe XML de NF-e, NFC-e e NFS-e sem digitar. A IA lê boletos e comprovantes, e uma pessoa aprova.",
    pain: "Horas digitando nota fiscal e boleto, com erro de valor e nota lançada duas vezes.",
    features: [
      "Leitura de XML de NF-e, NFC-e e NFS-e, sem digitação",
      "A mesma nota não entra duas vezes",
      "Leitura de documentos com inteligência artificial",
      "Tudo nasce como pendente e passa por aprovação humana",
      "Pacote do contador com planilhas e documentos do período",
    ],
    segments: ["construtoras", "arquitetura", "gestao-empresarial"],
    status: "disponivel",
  },
  {
    slug: "portal-do-cliente",
    name: "Portal do Cliente e Relatórios",
    icon: MonitorSmartphone,
    group: "Relacionamento",
    seoTitle: "Portal do cliente para acompanhar a obra online",
    summary: "O cliente acompanha a obra por um link seguro, com a sua marca, sem ver custo interno nem margem.",
    pain: "O cliente liga toda semana perguntando como está a obra.",
    features: [
      "Link seguro por obra, sem senha para o cliente",
      "Andamento da obra com a marca da sua empresa",
      "Nunca mostra custo, BDI, margem ou dados internos da equipe",
      "Relatório para o cliente pronto para imprimir",
      "Link desativado a qualquer momento",
    ],
    segments: ["construtoras", "arquitetura"],
    status: "disponivel",
  },
  {
    slug: "arquitetura-e-projetos",
    mockup: "architecture",
    name: "Arquitetura e Projetos",
    icon: PencilRuler,
    group: "Planejamento",
    seoTitle: "Software de gestão para escritório de arquitetura",
    summary: "Projetos por fases, honorários, envio de pranchas e entregas, no mesmo sistema do financeiro e da obra.",
    pain: "O escritório não sabe se o honorário cobre as horas gastas em cada fase do projeto.",
    features: [
      "Projetos organizados por fases de projeto, com responsáveis",
      "Honorários vinculados ao projeto e ao financeiro",
      "Envio e organização de pranchas",
      "Registro de entregas ao cliente",
      "Projeto e obra no mesmo cadastro, para escritórios que também executam",
    ],
    segments: ["arquitetura"],
    status: "disponivel",
  },
  {
    slug: "whatsapp-e-assistente",
    name: "WhatsApp e Assistente de Consulta",
    icon: MessagesSquare,
    group: "Relacionamento",
    seoTitle: "ERP integrado ao WhatsApp com assistente de consulta",
    summary: "Consulte saldos e obras pelo WhatsApp e envie boletins e recibos com consentimento do destinatário.",
    pain: "O gestor precisa abrir o computador só para saber o saldo do dia.",
    features: [
      "Assistente que só consulta: nunca altera dados pelo WhatsApp",
      "Só usuários verificados conversam com o assistente",
      "Envio de boletins, recibos e alertas com consentimento",
      "Comprovantes recebidos entram como pendentes para conferência",
    ],
    segments: ["construtoras", "arquitetura", "gestao-empresarial"],
    status: "beta",
  },
  {
    slug: "relatorios-e-dre",
    mockup: "cashflow",
    name: "Relatórios, DRE e Auditoria",
    icon: BarChart3,
    group: "Gestão",
    seoTitle: "DRE gerencial, aging e relatórios para construtoras e empresas de serviço",
    summary: "DRE gerencial, aging da carteira, lucratividade por cliente e trilha de auditoria das ações críticas.",
    pain: "O resultado do mês só aparece quando o contador fecha, semanas depois.",
    features: [
      "DRE gerencial e aging de contas a receber e a pagar",
      "Lucratividade por cliente e por obra",
      "Central de relatórios com exportação",
      "Auditoria de baixas, estornos, exclusões e configurações",
      "Perfis de acesso: administrador, engenheiro, financeiro e somente leitura",
    ],
    segments: ["construtoras", "arquitetura", "gestao-empresarial"],
    status: "disponivel",
  },
];

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug);

export const statusLabel: Record<ModuleStatus, string> = {
  disponivel: "Disponível",
  beta: "Beta",
  "em-breve": "Em breve",
};
