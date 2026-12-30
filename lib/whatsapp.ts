import { contact } from "./data";
export function whatsappUrl(message = contact.defaultWhatsAppMessage) {
  return `${contact.whatsappBaseUrl}/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
