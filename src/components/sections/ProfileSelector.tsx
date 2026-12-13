"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { profiles } from "@/content/profiles";
import type { Segment } from "@/content/modules";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Mockup } from "@/components/mockups";
import { cn } from "@/lib/cn";

export function ProfileSelector() {
  const [active, setActive] = useState<Segment>("construtoras");
  const reduce = useReducedMotion();
  const p = profiles.find((x) => x.key === active)!;

  return (
    <section id="solucoes" className="relative bg-paper py-24 sm:py-32">
      <div aria-hidden="true" className="blueprint-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Soluções por segmento"
          title="Escolha seu perfil e veja o Summa ERP pelo seu ângulo"
          description="Um só sistema, com a profundidade que cada negócio precisa. Os módulos se somam conforme a empresa cresce."
        />

        <div role="tablist" aria-label="Perfil da empresa" className="mx-auto mt-10 grid max-w-3xl gap-2 rounded-2xl bg-white p-1.5 ring-1 ring-line sm:grid-cols-3">
          {profiles.map((pr) => (
            <button
              key={pr.key}
              role="tab"
              type="button"
              aria-selected={active === pr.key}
              onClick={() => setActive(pr.key)}
              className={cn(
                "relative flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition",
                active === pr.key ? "text-white" : "text-ink-600 hover:text-ink-950",
              )}
            >
              {active === pr.key && (
                <motion.span layoutId="profile-pill" className="absolute inset-0 rounded-xl bg-ink-950" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />
              )}
              <pr.icon className="relative h-4 w-4" />
              <span className="relative">{pr.tab}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={p.key}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid items-start gap-10 lg:grid-cols-2 lg:gap-14"
          >
            <div>
              <h3 className="text-balance text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">{p.headline}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-ink-600">{p.description}</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">Sem o Summa</p>
                  <ul className="mt-3 space-y-2.5">
                    {p.pains.map((pain) => (
                      <li key={pain} className="flex gap-2 text-sm text-ink-600">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" /> {pain}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500">O que você enxerga</p>
                  <ul className="mt-3 space-y-2.5">
                    {p.sees.map((s) => (
                      <li key={s} className="flex gap-2 text-sm font-medium text-ink-800">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                {p.gains.map((g) => (
                  <div key={g.title} className="rounded-xl border border-line bg-white p-4">
                    <p className="text-sm font-semibold text-ink-950">{g.title}</p>
                    <p className="mt-1 text-sm text-ink-600">{g.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={`/demonstracao?segmento=${p.key}`} size="lg" data-cta={`perfil-demo-${p.key}`}>
                  Ver demonstração para {p.tab.toLowerCase()} <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <Link href={p.href} className="text-sm font-medium text-brand-700 hover:text-brand-600">
                  Conhecer a solução completa →
                </Link>
              </div>
            </div>
            <div className="lg:sticky lg:top-24">
              <Mockup name={p.mockup} />
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
