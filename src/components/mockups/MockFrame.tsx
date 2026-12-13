import { cn } from "@/lib/cn";

/** Moldura de janela do ERP para as telas simuladas. */
export function MockFrame({
  title,
  crumb,
  children,
  className,
}: {
  title: string;
  crumb?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-ink-950/10 bg-white shadow-2xl shadow-ink-950/20", className)}>
      <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-300" />
        </div>
        <div className="min-w-0 truncate text-xs text-ink-500">
          {crumb && <span className="text-ink-400">{crumb} / </span>}
          <span className="font-medium text-ink-700">{title}</span>
        </div>
        <span className="ml-auto hidden rounded bg-ink-950/5 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-500 sm:inline">
          dados ilustrativos
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function Kpi({ label, value, hint, tone = "neutral" }: { label: string; value: string; hint?: string; tone?: "neutral" | "ok" | "risk" | "signal" }) {
  const toneCls = { neutral: "text-ink-500", ok: "text-green-600", risk: "text-red-600", signal: "text-amber-600" }[tone];
  return (
    <div className="rounded-lg border border-line bg-white p-3">
      <p className="text-[11px] font-medium uppercase tracking-wide text-ink-500">{label}</p>
      <p className="mt-1 whitespace-nowrap text-base font-semibold tabular-nums tracking-tight text-ink-950 sm:text-lg">{value}</p>
      {hint && <p className={cn("mt-0.5 text-[11px]", toneCls)}>{hint}</p>}
    </div>
  );
}

export function Bar({ value, tone = "brand" }: { value: number; tone?: "brand" | "ok" | "risk" | "signal" }) {
  const toneCls = { brand: "bg-brand-500", ok: "bg-green-500", risk: "bg-red-500", signal: "bg-amber-500" }[tone];
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-950/5">
      <div className={cn("h-full rounded-full", toneCls)} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}
