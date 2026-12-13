export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Quanto tempo leva para implantar o Summa ERP?",
    a: "Depende do volume de dados e de quantos módulos a empresa vai usar. O caminho é sempre o mesmo: demonstração com o seu cenário, configuração dos cadastros, importação dos dados e treinamento por perfil. Na demonstração já combinamos um cronograma realista para o seu caso.",
  },
  {
    q: "Consigo trazer meus dados das planilhas e do sistema atual?",
    a: "Sim. Tabelas de preço entram por arquivo (SINAPI em .xlsx ou qualquer tabela em CSV), extratos bancários por OFX ou CSV e notas fiscais pelo XML. Cadastros de clientes, fornecedores e obras são importados na implantação, com conferência antes de entrar em produção.",
  },
  {
    q: "Minha equipe não tem familiaridade com sistemas. A curva de aprendizado é grande?",
    a: "Cada pessoa vê só o que precisa. O engenheiro usa cronograma e diário de obra, o financeiro usa contas e conciliação, o gestor acompanha painéis. O diário de obra foi feito para o celular, e o treinamento é separado por perfil.",
  },
  {
    q: "Preciso contratar tudo de uma vez?",
    a: "Não. A gestão empresarial é a base. Obras e Arquitetura são módulos que você ativa quando fizer sentido, e o que não foi contratado nem aparece na tela.",
  },
  {
    q: "Funciona para obra por empreitada e por administração?",
    a: "Sim. Para empreitada você acompanha custo estimado, valor contratado e margem. Para administração, o demonstrativo de despesas gera a cobrança por natureza: reembolso, fornecimento próprio e taxa de administração.",
  },
  {
    q: "O cliente final vê os meus custos no portal?",
    a: "Nunca. O portal do cliente mostra o andamento da obra com a sua marca e jamais exibe custo, BDI, margem ou dados internos da equipe. O link pode ser desativado a qualquer momento.",
  },
  {
    q: "Meus dados ficam seguros?",
    a: "Os dados de cada empresa são isolados dos dados das demais, o acesso é por perfil (administrador, engenheiro, financeiro e somente leitura) e as ações críticas, como baixas, estornos e exclusões, ficam registradas em auditoria. O tratamento de dados segue a LGPD.",
  },
  {
    q: "O sistema emite nota fiscal?",
    a: "Hoje não. O Summa ERP importa o XML das notas recebidas e emitidas e prepara o pacote do contador com documentos e planilhas do período. A emissão continua no emissor que você já usa.",
  },
  {
    q: "Funciona no celular?",
    a: "Sim, pelo navegador, sem instalar nada. As telas de campo, como o diário de obra, foram desenhadas para celular e tablet.",
  },
];
