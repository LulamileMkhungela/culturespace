export const toMinorUnits = (amountZar) => {
  const amount = Number(amountZar);
  return Number.isFinite(amount) ? Math.round(amount * 100) : Number.NaN;
};

export const fromMinorUnits = (minorUnits) => Number(minorUnits) / 100;

export const formatPrice = (amountZar) => {
  const minorUnits = toMinorUnits(amountZar);
  const amount = fromMinorUnits(minorUnits);
  const hasMinorUnits = Math.abs(minorUnits % 100) > 0;
  const formatted = amount.toLocaleString('en-ZA', {
    minimumFractionDigits: hasMinorUnits ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `R ${formatted}`;
};

export const formatDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
};

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const DELIVERY_FEE = 85;
export const FREE_DELIVERY_THRESHOLD = 1200;
