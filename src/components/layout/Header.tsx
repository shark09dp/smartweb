"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { ctas, mainNav, solutionsNav } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const pathname = usePathname();
  const consultant = whatsappLink("Olá! Quero falar com um consultor do Summa ERP.");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // fecha menus ao trocar de página (ajuste de estado na renderização, sem efeito)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setSolOpen(false);
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-ink-950/85 backdrop-blur-xl border-b border-white/10" : "bg-transparent border-b border-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          <div className="relative" onMouseEnter={() => setSolOpen(true)} onMouseLeave={() => setSolOpen(false)}>
            <button
              type="button"
              aria-expanded={solOpen}
              aria-haspopup="true"
              onClick={() => setSolOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm text-ink-300 transition hover:text-white"
            >
              Soluções por segmento <ChevronDown className={cn("h-4 w-4 transition", solOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {solOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full w-[22rem] pt-2"
                >
                  <div className="rounded-xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl backdrop-blur-xl">
                    {solutionsNav.map((s) => (
                      <Link key={s.href} href={s.href} className="block rounded-lg p-3 transition hover:bg-white/5">
                        <span className="block text-sm font-medium text-white">{s.label}</span>
                        <span className="mt-0.5 block text-xs text-ink-400">{s.description}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 text-sm text-ink-300 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink
            href={consultant ?? "/demonstracao"}
            external={!!consultant}
            variant="secondary"
            data-cta="header-consultor"
          >
            {ctas.secondary.label}
          </ButtonLink>
          <ButtonLink href={ctas.primary.href} data-cta="header-demo">
            {ctas.primary.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white ring-1 ring-white/15 lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Menu móvel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <Container className="flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
              <p className="px-3 pb-1 pt-2 font-mono text-[11px] uppercase tracking-widest text-ink-500">Soluções por segmento</p>
              {solutionsNav.map((s) => (
                <Link key={s.href} href={s.href} className="flex items-center justify-between rounded-lg px-3 py-3 text-white hover:bg-white/5">
                  {s.label} <ArrowRight className="h-4 w-4 text-ink-500" />
                </Link>
              ))}
              <div className="my-2 h-px bg-white/10" />
              {mainNav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-white hover:bg-white/5">
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 grid gap-2">
                <ButtonLink href={ctas.primary.href} size="lg">
                  {ctas.primary.label}
                </ButtonLink>
                <ButtonLink href={consultant ?? "/demonstracao"} external={!!consultant} variant="secondary" size="lg">
                  {ctas.secondary.label}
                </ButtonLink>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
