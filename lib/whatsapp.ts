/**
 * Genera la URL de WhatsApp con mensaje precargado.
 * El número viene de la variable de entorno NEXT_PUBLIC_WHATSAPP_NUMBER.
 */
export function getWhatsAppUrl(message?: string): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '5215512345678';
  const defaultMessage = 'Hola, quiero hacer un pedido en Café de Flores ☕';
  const encodedMessage = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Genera la URL de WhatsApp para pedir un producto específico.
 */
export function getProductWhatsAppUrl(productName: string): string {
  const message = `Hola, me gustaría pedir: ${productName} ☕`;
  return getWhatsAppUrl(message);
}
