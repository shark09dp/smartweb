/** WhatsApp comercial da Summa. NEXT_PUBLIC_WHATSAPP_NUMBER, se definido, substitui o padrão. */
const DEFAULT_WHATSAPP_NUMBER = "5531972687748";

export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");

/** Número formatado para exibição, ex.: +55 31 97268-7748. */
export const whatsappDisplay = formatBrPhone(whatsappNumber);

export const defaultWhatsappMessage = "Olá! Vim pelo site e quero conhecer o Summa ERP.";

/** Link wa.me com mensagem pré-formatada. Retorna null se o número não estiver configurado. */
export function whatsappLink(message: string = defaultWhatsappMessage): string | null {
  if (!whatsappNumber) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatBrPhone(digits: string): string {
  const m = digits.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+55 ${m[1]} ${m[2]}-${m[3]}` : digits ? `+${digits}` : "";
}
