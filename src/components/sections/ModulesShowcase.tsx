"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { modules, statusLabel, type Segment } from "@/content/modules";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

const filters: { key: Segment | "todos"; label: string }[] = [
  { key: "todos", label: "Todos os módulos" },
  { key: "construtoras", label: "Construtoras" },
  { key: "arquitetura", label: "Arquitetura" },
  { key: "gestao-empresarial", label: "Gestão empresarial" },
];

export function ModulesShowcase({ id = "funcionalidades", heading = true }: { id?: string; heading?: boolean }) {
  const [filter, setFilter] = useState<Segment | "todos">("todos");
  const list = filter === "todos" ? modules : modules.filter((m) => m.segments.includes(filter));

  return (
    <section id={id} className="bg-white py-24 sm:py-32">
      <Container>
        {heading && (
          <SectionHeading
            eyebrow="Módulos"
            title="Tudo o que a obra e a empresa precisam, conectado"
            description="Cada lançamento cai no centro de custo certo. O que acontece no canteiro aparece no financeiro no mesmo dia."
          />
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrar módulos por segmento">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                filter === f.key ? "bg-ink-950 text-white" : "bg-paper text-ink-600 ring-1 ring-line hover:text-ink-950",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <motion.ul layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((m) => (
              <motion.li
                key={m.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  href={`/funcionalidades/${m.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-paper/60 p-6 transition hover:-translate-y-0.5 hover:border-ink-300 hover:bg-white hover:shadow-xl hover:shadow-ink-950/5"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white transition group-hover:bg-brand-600">
                      <m.icon className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      {m.status !== "disponivel" && <Badge tone="signal">{statusLabel[m.status]}</Badge>}
                      {m.upcoming && <Badge tone="brand">Novidade a caminho</Badge>}
                      <ArrowUpRight className="h-4 w-4 text-ink-400 transition group-hover:text-brand-600" />
                    </div>
                  </div>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-ink-500">{m.group}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink-950">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{m.summary}</p>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Container>
    </section>
  );
}
