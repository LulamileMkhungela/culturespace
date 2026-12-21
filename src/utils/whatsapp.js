import { WHATSAPP_NUMBER } from '../config.js';
import { formatPrice } from './format.js';
import { publicRouteUrl } from './public-asset.js';

export function buildWhatsAppOrderMessage({ items, subtotal, delivery, total, customer, notes }) {
  const lines = [];
  lines.push('Hi Culture Space! 👋');
  lines.push('I would like to place an order:');
  lines.push('');
  items.forEach((item, i) => {
    const variant = [item.size, item.color && item.color !== 'Default' ? item.color : null].filter(Boolean).join(' / ');
    lines.push(`${i + 1}. ${item.name}${variant ? ` (${variant})` : ''} x${item.qty} - ${formatPrice(item.price * item.qty)}`);
  });
  lines.push('');
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);
  lines.push(`Delivery: ${delivery === 0 ? 'Free' : formatPrice(delivery)}`);
  lines.push(`*Total: ${formatPrice(total)}*`);
  if (customer?.name || customer?.phone || customer?.address) {
    lines.push('');
    lines.push('My details:');
    if (customer.name) lines.push(`Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.email) lines.push(`Email: ${customer.email}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
  }
  if (notes) {
    lines.push('');
    lines.push(`Note: ${notes}`);
  }
  lines.push('');
  lines.push('Please confirm availability and payment/delivery details. Thank you!');
  return lines.join('\n');
}

export function getWhatsAppOrderUrl(orderDetails) {
  const text = encodeURIComponent(buildWhatsAppOrderMessage(orderDetails));
  const number = (WHATSAPP_NUMBER || '').replace(/[^0-9]/g, '');
  if (!number) return `https://wa.me/?text=${text}`;
  return `https://wa.me/${number}?text=${text}`;
}

export function getWhatsAppProductUrl(product) {
  const lines = [
    'Hi Culture Space! 👋',
    `I'm interested in this item:`,
    '',
    `*${product.name}*`,
    product.sourceOnRequest
      ? (product.sourceOnRequestNote || 'Availability and price: please confirm sourcing and authenticity before purchase.')
      : `Price: ${formatPrice(product.price)}`,
    `Category: ${product.category}`,
    `Culture: ${product.culture}`,
    '',
    `Link: ${new URL(publicRouteUrl(`/product/${product.id}`), window.location.origin).toString()}`,
    '',
    'Is this available?',
  ];
  const text = encodeURIComponent(lines.join('\n'));
  const number = (WHATSAPP_NUMBER || '').replace(/[^0-9]/g, '');
  if (!number) return `https://wa.me/?text=${text}`;
  return `https://wa.me/${number}?text=${text}`;
}
