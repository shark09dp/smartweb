"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { brl, planByKey, sizeFor, type PlanKey } from "@/content/plans";
import { projectsOptions, usersOptions } from "@/content/leadOptions";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

const needs = [
  { key: "obras", label: "Gestão de obras", hint: "orçamento, cronograma, campo, medições" },
  { key: "arquitetura", label: "Projetos de arquitetura", hint: "fases, honorários, pranchas" },
  { key: "financeiro", label: "Financeiro e gestão", hint: "sempre incluído", locked: true },
] as const;

function projectsBucket(n: number) {
  if (n === 0) return projectsOptions[0];
  if (n <= 3) return projectsOptions[1];
  if (n <= 10) return projectsOptions[2];
  if (n <= 30) return projectsOptions[3];
  return projectsOptions[4];
}
function usersBucket(n: number) {
  if (n <= 3) return usersOptions[0];
  if (n <= 10) return usersOptions[1];
  if (n <= 25) return usersOptions[2];
  return usersOptions[3];
}

export function PlanSimulator({ heading = true }: { heading?: boolean }) {
  const [obras, setObras] = useState(true);
  const [arq, setArq] = useState(false);
  const [projects, setProjects] = useState(4);
  const [users, setUsers] = useState(6);

  const planKey: PlanKey = obras && arq ? "completo" : obras ? "obras" : arq ? "arquitetura" : "essencial";
  const plan = planByKey(planKey)!;
  const size = sizeFor(projects, users);
  const segment = obras ? "construtoras" : arq ? "arquitetura" : "gestao-empresarial";

  const query = useMemo(
    () =>
      new URLSearchParams({
        segmento: segment,
        plano: planKey,
        obras: projectsBucket(projects),
        usuarios: usersBucket(users),
      }).toString(),
    [segment, planKey, projects, users],
  );

  const wa = whatsappLink(
    `Olá! Simulei no site o pacote ${plan.name} (${size.label.toLowerCase()}), com ${projects} obras/projetos ativos e ${users} usuários. Quero receber uma proposta do Summa ERP.`,
  );

  const toggle = (k: "obras" | "arquitetura") => (k === "obras" ? setObras((v) => !v) : setArq((v) => !v));

  return (
    <section id="simulador" className="bg-paper py-24 sm:py-32">
      <Container>
        {heading && (
          <SectionHeading
            eyebrow="Simulador"
            title="Monte o Summa ERP do tamanho da sua operação"
            description="Escolha o que precisa controlar e o porte da empresa. Mostramos o pacote indicado e você recebe a proposta."
          />
        )}
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <p className="text-sm font-semibold text-ink-950">1. O que você precisa controlar?</p>
            <div className="mt-3 grid gap-2">
              {needs.map((n) => {
                const checked = n.key === "financeiro" ? true : n.key === "obras" ? obras : arq;
                const locked = "locked" in n && n.locked;
                return (
                  <button
                    key={n.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    aria-disabled={locked}
                    onClick={() => !locked && toggle(n.key as "obras" | "arquitetura")}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition",
                      checked ? "border-brand-500 bg-brand-50/60" : "border-line hover:border-ink-300",
                      locked && "cursor-default opacity-80",
                    )}
                  >
                    <span className={cn("flex h-5 w-5 items-center justify-center rounded-md border", checked ? "border-brand-600 bg-brand-600 text-white" : "border-ink-300")}>
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink-950">{n.label}</span>
                      <span className="block text-xs text-ink-500">{n.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Slider label="2. Obras ou projetos ativos ao mesmo tempo" value={projects} onChange={setProjects} min={0} max={50} suffix={projects >= 50 ? "+" : ""} />
            <Slider label="3. Pessoas que vão usar o sistema" value={users} onChange={setUsers} min={1} max={50} suffix={users >= 50 ? "+" : ""} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={planKey}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="relative flex flex-col overflow-hidden rounded-2xl bg-ink-950 p-6 text-white sm:p-8"
            >
              <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
              <div className="relative flex flex-1 flex-col">
                <p className="font-mono text-[11px] uppercase tracking-widest text-brand-300">Pacote indicado</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">{plan.name}</p>
                <p className="text-sm text-ink-400">{plan.tagline}</p>
                <p className="mt-4 inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium">{size.label}</p>
                <p className="mt-2 text-sm text-ink-300">{size.text}</p>
                <ul className="mt-6 space-y-2">
                  {plan.includes.map((i) => (
                    <li key={i} className="flex gap-2 text-sm text-ink-200">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" /> {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <p className="text-sm text-ink-400">Investimento</p>
                  <p className="text-xl font-semibold">{plan.priceFrom ? `a partir de ${brl(plan.priceFrom)}/mês` : "Proposta sob medida"}</p>
                  <div className="mt-5 grid gap-2">
                    <ButtonLink href={`/demonstracao?${query}`} size="lg" data-cta="simulador-proposta">
                      Receber proposta <ArrowRight className="h-4 w-4" />
                    </ButtonLink>
                    {wa && (
                      <ButtonLink href={wa} external size="lg" variant="secondary" data-cta="simulador-whatsapp">
                        <MessageCircle className="h-4 w-4" /> Enviar simulação no WhatsApp
                      </ButtonLink>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  suffix?: string;
}) {
  return (
    <label className="mt-8 block">
      <span className="flex items-baseline justify-between text-sm font-semibold text-ink-950">
        {label}
        <span className="font-mono text-lg text-brand-700 tabular-nums">
          {value}
          {suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-brand-600"
      />
    </label>
  );
}
