import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Module } from "@/content/modules";
import { statusLabel } from "@/content/modules";
import { Badge } from "@/components/ui/Badge";

export function ModuleCards({ items }: { items: Module[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m) => (
        <li key={m.slug}>
          <Link
            href={`/funcionalidades/${m.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-ink-300 hover:shadow-xl hover:shadow-ink-950/5"
          >
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-950 text-white transition group-hover:bg-brand-600">
                <m.icon className="h-5 w-5" />
              </span>
              <div className="flex items-center gap-2">
                {m.status !== "disponivel" && <Badge tone="signal">{statusLabel[m.status]}</Badge>}
                <ArrowUpRight className="h-4 w-4 text-ink-400 transition group-hover:text-brand-600" />
              </div>
            </div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-950">{m.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">{m.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
