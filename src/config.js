/**
 * Site config. Keep the WhatsApp number blank until the verified business number
 * is supplied via VITE_WHATSAPP_NUMBER (international digits, without a leading +).
 */
export const WHATSAPP_NUMBER = String(import.meta.env?.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');

export const SITE = {
  name: 'Culture Space',
  email: 'hello@culturespace.co.za',
  instagram: 'https://www.instagram.com/culturespacesa/',
  facebook: 'https://www.facebook.com/culturespacesa/',
  location: 'Johannesburg, South Africa',
  currency: 'ZAR',
};
