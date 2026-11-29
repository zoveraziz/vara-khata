/**
 * Formatting utilities for Vara Khata
 */

/**
 * Converts numbers or digit strings to localized Bengali numerals.
 * e.g., 16000 -> "১৬,০০০", 3 -> "৩", "3200" -> "৩২০০"
 */
export const toBn = (n: number | string | undefined | null): string => {
  if (n === undefined || n === null || n === '') return '';
  if (typeof n === 'number') {
    return n.toLocaleString('bn-BD');
  }
  return String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[parseInt(d, 10)]);
};
