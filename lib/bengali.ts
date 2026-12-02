const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

/**
 * Formats a number (with standard thousands separators) into Bengali digits.
 */
export function toBn(num: number | string | undefined | null): string {
  if (num === undefined || num === null) return '০';
  const formatted = typeof num === 'number' ? num.toLocaleString('en-US') : String(num);
  return formatted.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Converts digits inside any string (phone numbers, dates, codes) into Bengali digits
 * without adding commas.
 */
export function toBnRaw(val: string | number | undefined | null): string {
  if (val === undefined || val === null) return '';
  return String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Extracts a crisp Bengali short badge (e.g., "১এ", "২বি") from a flat name.
 */
export function toBnFlatBadge(flatName?: string): string {
  if (!flatName) return 'ফ্ল্যা';
  const cleaned = flatName
    .replace(/ফ্ল্যাট/g, '')
    .replace(/রুম/g, '')
    .replace(/দোকান/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[-\s]+/g, '')
    .trim();
  if (!cleaned) return 'ফ্ল্যা';
  return toBnRaw(cleaned).slice(0, 3);
}
