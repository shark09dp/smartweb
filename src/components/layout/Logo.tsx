import Link from "next/link";
import type { CSSProperties } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { cn } from "@/lib/cn";

/** Logo do Summa ERP com link para a home. Os arquivos de marca vêm do repositório smart-brand. */
export function Logo({ dark = true, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Summa ERP, página inicial" className={cn("inline-flex", className)}>
      <BrandLogo
        product="summa-erp"
        size={34}
        title=""
        className={dark ? "text-white" : "text-ink-950"}
        style={dark ? ({ "--brand-accent": "#00A8E8" } as CSSProperties) : undefined}
      />
    </Link>
  );
}
