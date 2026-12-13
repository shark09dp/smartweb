import { PageHero } from "@/components/pages/PageHero";
import { ModulesShowcase } from "@/components/sections/ModulesShowcase";
import { IntegrationFlow } from "@/components/sections/IntegrationFlow";
import { FinalCta } from "@/components/sections/FinalCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Funcionalidades do ERP para obras, arquitetura e gestão",
  description:
    "Conheça os módulos do Summa ERP: orçamento com SINAPI, cronograma e Curva S, diário de obra, medições, equipe e segurança, estoque, financeiro com centros de custo, XML fiscal, portal do cliente e arquitetura.",
  path: "/funcionalidades",
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Funcionalidades"
        title="Um ERP completo, do canteiro ao financeiro"
        intro="Módulos que se conectam pelo centro de custo. O que é lançado em um aparece nos outros, sem digitação dupla."
        crumbs={[{ label: "Funcionalidades", href: "/funcionalidades" }]}
      />
      <ModulesShowcase heading={false} id="modulos" />
      <IntegrationFlow />
      <FinalCta />
    </>
  );
}
