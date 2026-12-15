export const CATEGORIES = ['Electronics', 'Appliance', 'Furniture', 'Vehicle', 'Other'];
export const EXPIRING_DAYS = 30;
const DAY = 86_400_000;

/** Adds months in UTC, clamping to month end (31 Jan + 1 month = 28/29 Feb). */
export function addMonths(date, months) {
  const d = new Date(date);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, lastDay));
  return d;
}

export function warrantyInfo(purchaseDate, warrantyMonths, now = new Date()) {
  const expiryDate = addMonths(purchaseDate, warrantyMonths);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const daysLeft = Math.round((expiryDate - today) / DAY);
  const status = daysLeft < 0 ? 'expired' : daysLeft <= EXPIRING_DAYS ? 'expiring' : 'active';
  return { expiryDate, daysLeft, status };
}
