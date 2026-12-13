"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LayoutDashboard, CalendarRange, TrendingUp, Wallet, Calculator } from "lucide-react";
import { Mockup } from "@/components/mockups";
import type { MockupKey } from "@/content/profiles";
import { cn } from "@/lib/cn";

const tabs: { key: MockupKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: "dashboard", label: "Raio-X da obra", icon: LayoutDashboard },
  { key: "schedule", label: "Cronograma", icon: CalendarRange },
  { key: "scurve", label: "Curva S", icon: TrendingUp },
  { key: "cashflow", label: "Fluxo de caixa", icon: Wallet },
  { key: "budget", label: "Orçamento", icon: Calculator },
];

/** Prévia interativa do ERP no hero. Gira sozinha até o visitante escolher uma aba. */
export function HeroPreview() {
  const [active, setActive] = useState<MockupKey>("dashboard");
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || reduce) return;
    const t = window.setInterval(() => {
      setActive((cur) => tabs[(tabs.findIndex((x) => x.key === cur) + 1) % tabs.length].key);
    }, 6000);
    return () => window.clearInterval(t);
  }, [auto, reduce]);

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-x-10 -top-10 bottom-0 -z-10 rounded-[3rem] bg-brand-600/25 blur-3xl" />
      <div role="tablist" aria-label="Telas do Summa ERP" className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={active === t.key}
            onClick={() => {
              setActive(t.key);
              setAuto(false);
            }}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition",
              active === t.key ? "bg-white text-ink-950" : "bg-white/5 text-ink-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white",
            )}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="relative min-h-[420px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Mockup name={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
