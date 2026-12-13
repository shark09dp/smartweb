"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/** Botão flutuante consultivo: aparece após rolar um pouco, com uma pergunta curta. */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [hint, setHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const href = whatsappLink("Olá! Estou no site do Summa ERP e quero tirar uma dúvida.");

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = window.setTimeout(() => setHint(true), 12000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(t);
    };
  }, []);

  if (!href) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 12 }}
          className="fixed bottom-5 right-5 z-40 flex items-end gap-3"
        >
          <AnimatePresence>
            {hint && !dismissed && (
              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                className="relative hidden max-w-[15rem] rounded-xl bg-white p-3 pr-8 text-sm text-ink-700 shadow-xl ring-1 ring-line sm:block"
              >
                Dúvida sobre implantação ou migração? Um consultor responde no WhatsApp.
                <button
                  type="button"
                  aria-label="Fechar aviso"
                  onClick={() => setDismissed(true)}
                  className="absolute right-2 top-2 rounded p-0.5 text-ink-400 hover:text-ink-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar com um consultor pelo WhatsApp"
            data-cta="whatsapp-flutuante"
            className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105"
          >
            <MessageCircle className="h-6 w-6" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
