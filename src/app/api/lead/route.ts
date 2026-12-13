import { segmentOptions, projectsOptions, usersOptions } from "@/content/leadOptions";

/**
 * Recebe o formulário de qualificação e repassa ao webhook do CRM (LEAD_WEBHOOK_URL).
 * - Valida tudo no servidor; campo-armadilha descarta robôs.
 * - Limite simples por IP (memória do processo).
 * - Sem webhook: em desenvolvimento só registra no log; em produção responde 503 para o visitante usar o WhatsApp.
 */

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

type Lead = {
  name: string;
  company: string;
  email: string;
  phone: string;
  segment: string;
  projects: string;
  users: string;
  message: string;
  plan: string;
};

function validate(body: Record<string, unknown>): { lead?: Lead; error?: string } {
  const lead: Lead = {
    name: str(body.name, 120),
    company: str(body.company, 160),
    email: str(body.email, 160).toLowerCase(),
    phone: str(body.phone, 30).replace(/\D/g, ""),
    segment: str(body.segment, 40),
    projects: str(body.projects, 40),
    users: str(body.users, 40),
    message: str(body.message, 1500),
    plan: str(body.plan, 40),
  };
  if (lead.name.length < 2) return { error: "Informe seu nome." };
  if (lead.company.length < 2) return { error: "Informe o nome da empresa." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return { error: "Informe um e-mail válido." };
  if (lead.phone.length < 10 || lead.phone.length > 13) return { error: "Informe um WhatsApp com DDD." };
  if (!segmentOptions.some((s) => s.value === lead.segment)) return { error: "Escolha o segmento." };
  if (lead.projects && !(projectsOptions as readonly string[]).includes(lead.projects)) return { error: "Faixa de obras inválida." };
  if (lead.users && !(usersOptions as readonly string[]).includes(lead.users)) return { error: "Faixa de usuários inválida." };
  if (body.consent !== true) return { error: "É preciso aceitar o contato para continuar." };
  return { lead };
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Muitas tentativas. Aguarde um minuto ou fale pelo WhatsApp." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Requisição inválida." }, { status: 400 });
  }

  // campo-armadilha: preenchido só por robôs; responde ok sem fazer nada
  if (str(body.website, 200)) return Response.json({ ok: true });

  const { lead, error } = validate(body);
  if (!lead) return Response.json({ ok: false, error }, { status: 422 });

  const utm = typeof body.utm === "object" && body.utm !== null ? (body.utm as Record<string, unknown>) : {};
  const payload = {
    source: "site-summa-erp",
    receivedAt: new Date().toISOString(),
    lead,
    tracking: {
      utm_source: str(utm.utm_source, 120),
      utm_medium: str(utm.utm_medium, 120),
      utm_campaign: str(utm.utm_campaign, 120),
      utm_term: str(utm.utm_term, 120),
      utm_content: str(utm.utm_content, 120),
      page: str(body.page, 300),
      referrer: str(body.referrer, 300),
    },
  };

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      console.error("[lead] LEAD_WEBHOOK_URL não configurada: lead não entregue.");
      return Response.json({ ok: false, error: "Formulário indisponível no momento. Fale com a gente pelo WhatsApp." }, { status: 503 });
    }
    console.info("[lead] (dev, sem webhook)", JSON.stringify(payload));
    return Response.json({ ok: true });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook respondeu ${res.status}`);
  } catch (e) {
    console.error("[lead] falha ao entregar no webhook:", e instanceof Error ? e.message : e);
    return Response.json({ ok: false, error: "Não conseguimos registrar agora. Fale com a gente pelo WhatsApp." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
