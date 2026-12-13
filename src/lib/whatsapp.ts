export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export const defaultWhatsappMessage = "Olá! Vim pelo site e quero conhecer o Summa ERP.";

/** Link wa.me com mensagem pré-formatada. Retorna null se o número não estiver configurado. */
export function whatsappLink(message: string = defaultWhatsappMessage): string | null {
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
