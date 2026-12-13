import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Política de privacidade",
  description: "Como o Summa ERP trata os dados pessoais enviados pelo site, conforme a LGPD.",
  path: "/privacidade",
});

// ATENÇÃO: texto-base. Revise com o jurídico e preencha razão social, CNPJ e canal do encarregado (DPO).
export default function PrivacyPage() {
  return (
    <section className="bg-white pb-24 pt-32">
      <Container className="max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight text-ink-950">Política de privacidade</h1>
        <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink-700 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-ink-950">
          <p>
            Esta política explica como o Summa ERP trata os dados pessoais enviados por este site, conforme a Lei Geral de Proteção de Dados
            (Lei 13.709/2018).
          </p>
          <h2>Quais dados coletamos</h2>
          <p>
            Pelo formulário de demonstração: nome, empresa, e-mail, WhatsApp, segmento, faixa de obras e de usuários e a mensagem que você
            escrever. Também registramos a página de origem e parâmetros de campanha (UTM) para saber como você nos encontrou.
          </p>
          <h2>Para que usamos</h2>
          <p>Para entrar em contato sobre a sua solicitação, agendar a demonstração e enviar uma proposta. A base legal é o seu consentimento.</p>
          <h2>Com quem compartilhamos</h2>
          <p>Com a ferramenta de gestão de relacionamento (CRM) usada pela equipe comercial. Não vendemos dados pessoais.</p>
          <h2>Por quanto tempo guardamos</h2>
          <p>Enquanto houver relacionamento comercial ou até você pedir a exclusão.</p>
          <h2>Seus direitos</h2>
          <p>
            Você pode pedir acesso, correção, exclusão ou a revogação do consentimento a qualquer momento pelo canal do encarregado de dados
            indicado abaixo.
          </p>
          <h2>Contato do encarregado</h2>
          <p>[Preencher: razão social, CNPJ e e-mail do encarregado de dados.]</p>
        </div>
      </Container>
    </section>
  );
}
