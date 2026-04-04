/**
 * Calculate the per-person share for a split payment.
 * @param {number} total  - Total amount to split
 * @param {number} count  - Number of people splitting
 * @returns {number} Per-person share, or 0 when count is 0
 */
export function calculateShare(total, count) {
  if (count <= 0) return 0;
  return total / count;
}

/**
 * Toggle a contact id in/out of a selection array.
 * Returns a new array (immutable).
 * @param {number[]} selected
 * @param {number}   id
 * @returns {number[]}
 */
export function toggleContact(selected, id) {
  return selected.includes(id)
    ? selected.filter((c) => c !== id)
    : [...selected, id];
}

/**
 * Format a currency amount the same way the app does.
 * @param {number} amount
 * @returns {string}
 */
export function formatAmount(amount) {
  return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
