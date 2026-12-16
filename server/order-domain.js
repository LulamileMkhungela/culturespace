import { PRODUCTS } from '../src/data/products.js';
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD, fromMinorUnits, toMinorUnits } from '../src/utils/format.js';

const PRODUCTS_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));
const PROVINCES = new Set([
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'Northern Cape',
  'North West',
  'Western Cape',
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d\s.-]+$/;

function text(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function invalid(error, status = 400) {
  return { ok: false, status, error };
}

/**
 * Build an order quote from the server-owned catalogue. Client prices, names,
 * images and totals are never trusted when creating an order or Yoco checkout.
 */
export function validateAndQuoteOrder(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return invalid('Invalid order request.');
  }

  const customerInput = body.customer && typeof body.customer === 'object' ? body.customer : {};
  const deliveryInput = body.delivery && typeof body.delivery === 'object' ? body.delivery : {};
  const customer = {
    firstName: text(customerInput.firstName, 80),
    lastName: text(customerInput.lastName, 80),
    email: text(customerInput.email, 254).toLowerCase(),
    phone: text(customerInput.phone, 32),
  };
  const delivery = {
    address1: text(deliveryInput.address1, 160),
    address2: text(deliveryInput.address2, 160),
    city: text(deliveryInput.city, 100),
    province: text(deliveryInput.province, 40),
    postalCode: text(deliveryInput.postalCode, 4),
    notes: text(deliveryInput.notes ?? body.notes, 1000),
    country: 'South Africa',
  };

  if (!customer.firstName || !customer.lastName) return invalid('Please enter your first and last name.');
  if (!EMAIL_RE.test(customer.email)) return invalid('Please enter a valid email address.');
  if (customer.phone.length < 7 || customer.phone.length > 32 || !PHONE_RE.test(customer.phone)) {
    return invalid('Please enter a valid phone number.');
  }
  if (!delivery.address1 || !delivery.city) return invalid('Please enter your delivery address and city.');
  if (!PROVINCES.has(delivery.province)) return invalid('Please select a valid South African province.');
  if (!/^\d{4}$/.test(delivery.postalCode)) return invalid('Please enter a valid four-digit South African postal code.');

  if (!Array.isArray(body.items) || body.items.length === 0) return invalid('Your bag is empty.');
  if (body.items.length > 50) return invalid('Your order has too many different items. Please contact us for help.');

  const items = [];
  let subtotalInMinorUnits = 0;
  for (const input of body.items) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) return invalid('One of the items in your bag is invalid.');

    const productId = text(input.productId, 120);
    const product = PRODUCTS_BY_ID.get(productId);
    if (!product) return invalid('A product in your bag is no longer available. Please refresh your bag.');
    if (product.sourceOnRequest) {
      return invalid(`${product.name} requires an availability enquiry before it can be ordered online.`, 409);
    }
    if (!product.inStock) return invalid(`${product.name} is currently out of stock.`, 409);

    const qty = input.qty;
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) return invalid('Please check the quantity for each item.');

    const size = text(input.size, 40) || product.sizes?.[0] || 'One Size';
    const color = text(input.color, 60) || product.colors?.[0] || 'Default';
    if (Array.isArray(product.sizes) && product.sizes.length > 0 && !product.sizes.includes(size)) {
      return invalid(`Please choose a valid size for ${product.name}.`);
    }
    if (Array.isArray(product.colors) && product.colors.length > 0 && !product.colors.includes(color)) {
      return invalid(`Please choose a valid colour for ${product.name}.`);
    }

    const priceInMinorUnits = toMinorUnits(product.price);
    if (!Number.isSafeInteger(priceInMinorUnits) || priceInMinorUnits < 0) {
      return invalid('A product price is temporarily unavailable.', 503);
    }
    const lineTotalInMinorUnits = priceInMinorUnits * qty;
    if (!Number.isSafeInteger(lineTotalInMinorUnits) || !Number.isSafeInteger(subtotalInMinorUnits + lineTotalInMinorUnits)) {
      return invalid('The order total is too large to process. Please contact us for help.');
    }
    const price = fromMinorUnits(priceInMinorUnits);
    const lineTotal = fromMinorUnits(lineTotalInMinorUnits);
    subtotalInMinorUnits += lineTotalInMinorUnits;
    items.push({
      productId: product.id,
      name: product.name,
      price,
      qty,
      size,
      color,
      image: product.images?.[0] || '',
      lineTotal,
    });
  }

  const deliveryInMinorUnits = subtotalInMinorUnits >= toMinorUnits(FREE_DELIVERY_THRESHOLD)
    ? 0
    : toMinorUnits(DELIVERY_FEE);
  const subtotal = fromMinorUnits(subtotalInMinorUnits);
  const deliveryFee = fromMinorUnits(deliveryInMinorUnits);
  const total = fromMinorUnits(subtotalInMinorUnits + deliveryInMinorUnits);
  const totalsInput = body.totals && typeof body.totals === 'object' ? body.totals : {};
  const claimedSubtotal = Number(totalsInput.subtotal);
  const claimedDelivery = Number(totalsInput.delivery);
  const claimedTotal = Number(totalsInput.total);
  const claimedSubtotalInMinorUnits = toMinorUnits(claimedSubtotal);
  const claimedDeliveryInMinorUnits = toMinorUnits(claimedDelivery);
  const claimedTotalInMinorUnits = toMinorUnits(claimedTotal);
  if (
    !Number.isFinite(claimedSubtotal) ||
    !Number.isFinite(claimedDelivery) ||
    !Number.isFinite(claimedTotal) ||
    !Number.isSafeInteger(claimedSubtotalInMinorUnits) ||
    !Number.isSafeInteger(claimedDeliveryInMinorUnits) ||
    !Number.isSafeInteger(claimedTotalInMinorUnits) ||
    claimedSubtotalInMinorUnits !== subtotalInMinorUnits ||
    claimedDeliveryInMinorUnits !== deliveryInMinorUnits ||
    claimedTotalInMinorUnits !== subtotalInMinorUnits + deliveryInMinorUnits
  ) {
    return {
      ...invalid('Your bag total has changed. Review your bag and try again.', 409),
      totals: { subtotal, delivery: deliveryFee, total, currency: 'ZAR' },
    };
  }

  return {
    ok: true,
    customer,
    delivery,
    items,
    totals: { subtotal, delivery: deliveryFee, total, currency: 'ZAR' },
  };
}
