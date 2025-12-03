/**
 * Formats a number according to the Serbian locale (sr-RS) using localized number formatting.
 *
 * This function uses `Intl.NumberFormat` to display the number with appropriate thousand and decimal separators
 * following the formatting rules for Serbia.
 *
 * @param {number} number - The number to be formatted.
 * @returns {string} - The formatted number as a string with localized separators.
 *
 * @example
 * formatNumber(1234567.89); // "1.234.567,89"
 */
export function formatNumber(number: number): string {
  return new Intl.NumberFormat("sr-RS").format(number);
}
