import { cn } from "@/lib/cn";

type Tone = "brand" | "ok" | "risk" | "signal" | "neutral" | "dark";

const tones: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-700 ring-brand-100",
  ok: "bg-green-50 text-green-700 ring-green-100",
  risk: "bg-red-50 text-red-700 ring-red-100",
  signal: "bg-amber-50 text-amber-700 ring-amber-100",
  neutral: "bg-ink-950/5 text-ink-600 ring-ink-950/10",
  dark: "bg-white/5 text-ink-300 ring-white/10",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset", tones[tone], className)}>
      {children}
    </span>
  );
}
