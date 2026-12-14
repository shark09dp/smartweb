# Summa ERP — site comercial

Site institucional e de conversão do **Summa ERP**: gestão empresarial, obras (engenharia e construção civil) e escritórios de arquitetura.

## Stack

- **Next.js 16 (App Router) + React 19 + TypeScript**: páginas pré-renderizadas no build (HTML completo para o Google, carregamento rápido).
- **Tailwind CSS 4**: tokens de design em `src/app/globals.css`.
- **Motion (Framer Motion)**: micro-interações.
- **Lucide**: ícones.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # preencha o webhook (WhatsApp já tem padrão)
npm run dev                  # http://localhost:3000
```

Antes de subir: `npm run lint` e `npm run build`.

## Estrutura

```
src/app/                 rotas (home, soluções, funcionalidades, planos, demonstração, privacidade)
src/app/api/lead/        recebe o formulário e repassa ao webhook do CRM
src/components/layout/   header, footer, botão de WhatsApp
src/components/sections/ seções da home (hero, perfis, módulos, comparação, FAQ...)
src/components/mockups/  telas simuladas do ERP, feitas em código
src/components/ui/       botões, containers, badges
src/content/             textos e dados (módulos, perfis, FAQ, planos): edite aqui
src/lib/                 utilitários (site, WhatsApp, SEO)
```

## Variáveis de ambiente

Veja `.env.example`. O WhatsApp comercial padrão é +55 31 97268-7748 (`src/lib/whatsapp.ts`); `NEXT_PUBLIC_WHATSAPP_NUMBER` o substitui, se definido. Sem `LEAD_WEBHOOK_URL` o lead é só registrado no log do servidor.

## Conteúdo pendente

- Preços dos planos (`src/content/plans.ts`).
- Logos de clientes e depoimentos reais (nenhum número ou depoimento foi inventado).
- Logo definitivo e domínio.

## Fluxo de branches

`main` estável; trabalho em `develop`.
