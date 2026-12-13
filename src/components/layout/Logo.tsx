import Link from "next/link";
import { cn } from "@/lib/cn";

/** Marca provisória: sigma em bloco arquitetônico. Troque pelo logo definitivo quando houver. */
export function Logo({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Summa ERP, página inicial" className={cn("group inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <path d="M9 8h14v4h-8.5l5 4-5 4H23v4H9v-3.2L14.6 16 9 11.2z" fill="white" />
      </svg>
      <span className={cn("text-[17px] font-semibold tracking-tight", dark ? "text-white" : "text-ink-950")}>
        Summa<span className={dark ? "text-ink-400" : "text-ink-500"}> ERP</span>
      </span>
    </Link>
  );
}
