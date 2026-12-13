"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import { projectsOptions, segmentLabel, segmentOptions, usersOptions } from "@/content/leadOptions";
import { planByKey } from "@/content/plans";
import { Button, ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type Status = "idle" | "sending" | "done" | "error";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const params = useSearchParams();
  const initialSegment = segmentOptions.some((s) => s.value === params.get("segmento")) ? params.get("segmento")! : "";
  const initialPlan = planByKey(params.get("plano") ?? "")?.key ?? "";
  const initialProjects = (projectsOptions as readonly string[]).includes(params.get("obras") ?? "") ? params.get("obras")! : "";
  const initialUsers = (usersOptions as readonly string[]).includes(params.get("usuarios") ?? "") ? params.get("usuarios")! : "";

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    segment: initialSegment,
    projects: initialProjects,
    users: initialUsers,
    message: "",
    consent: false,
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const waMessage = () => {
    const lines = [
      `Olá! Sou ${form.name || "..."}${form.company ? `, da ${form.company}` : ""}.`,
      "Quero agendar uma demonstração do Summa ERP.",
      form.segment && `Segmento: ${segmentLabel(form.segment)}`,
      form.projects && `Obras/projetos ativos: ${form.projects}`,
      form.users && `Usuários: ${form.users}`,
      initialPlan && `Pacote de interesse: ${planByKey(initialPlan)?.name}`,
    ].filter(Boolean);
    return lines.join("\n");
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, params.get(k) ?? ""]));
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          plan: initialPlan,
          utm,
          page: window.location.pathname,
          referrer: document.referrer,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Não foi possível enviar agora.");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Não foi possível enviar agora.");
    }
  }

  const wa = whatsappLink(waMessage());

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="py-6 text-center" role="status">
            <CheckCircle2 className="mx-auto h-12 w-12 text-green-600" />
            <h3 className="mt-4 text-xl font-semibold text-ink-950">Recebemos seus dados, {form.name.split(" ")[0]}!</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-ink-600">
              Um consultor vai entrar em contato para agendar a demonstração. Quer adiantar? Continue a conversa agora pelo WhatsApp.
            </p>
            {wa && (
              <ButtonLink href={wa} external size="lg" className="mt-6 bg-[#25D366] hover:bg-[#1fb857]" data-cta="lead-whatsapp">
                <MessageCircle className="h-4 w-4" /> Continuar no WhatsApp
              </ButtonLink>
            )}
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate={false} className="grid gap-4" exit={{ opacity: 0, y: -8 }}>
            <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
              <Field label="Nome" required>
                <input required autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} />
              </Field>
              <Field label="Empresa" required>
                <input required autoComplete="organization" value={form.company} onChange={(e) => set("company", e.target.value)} className={inputCls} />
              </Field>
              <Field label="E-mail corporativo" required>
                <input required type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} />
              </Field>
              <Field label="WhatsApp com DDD" required>
                <input
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(11) 99999-9999"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
            <Field label="Segmento" required>
              <select required value={form.segment} onChange={(e) => set("segment", e.target.value)} className={inputCls}>
                <option value="" disabled>
                  Selecione
                </option>
                {segmentOptions.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Obras ou projetos ativos">
                <select value={form.projects} onChange={(e) => set("projects", e.target.value)} className={inputCls}>
                  <option value="">Selecione</option>
                  {projectsOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="Usuários do sistema">
                <select value={form.users} onChange={(e) => set("users", e.target.value)} className={inputCls}>
                  <option value="">Selecione</option>
                  {usersOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
            </div>
            {!compact && (
              <Field label="Qual o maior desafio hoje? (opcional)">
                <textarea rows={3} value={form.message} onChange={(e) => set("message", e.target.value)} className={cn(inputCls, "h-auto py-2.5")} />
              </Field>
            )}
            {/* campo-armadilha para robôs: invisível para pessoas */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Site
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} />
              </label>
            </div>
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-600">
              <input
                type="checkbox"
                required
                checked={form.consent}
                onChange={(e) => set("consent", e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-line accent-brand-600"
              />
              <span>
                Aceito ser contatado pelo Summa ERP por e-mail, telefone ou WhatsApp sobre esta solicitação, conforme a{" "}
                <a href="/privacidade" className="underline hover:text-ink-950">
                  Política de Privacidade
                </a>
                .
              </span>
            </label>
            {status === "error" && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
                {error}
                {wa && (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="ml-1 font-medium underline">
                    Falar pelo WhatsApp
                  </a>
                )}
              </div>
            )}
            <Button type="submit" size="lg" disabled={status === "sending"} data-cta="lead-enviar">
              {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {status === "sending" ? "Enviando..." : "Quero minha demonstração"}
              {status !== "sending" && <ArrowRight className="h-4 w-4" />}
            </Button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-ink-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Seus dados são usados só para este contato.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "h-11 w-full rounded-lg border border-line bg-white px-3 text-sm text-ink-950 shadow-sm outline-none transition placeholder:text-ink-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-ink-800">
      <span>
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
