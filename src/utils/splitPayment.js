/**
 * Calculate the equal share per person for a split payment.
 * Returns 0 if count is 0 to avoid division by zero.
 */
export function calculateShare(total, count) {
  if (count <= 0) return 0;
  return total / count;
}

/**
 * Toggle a contact id in a selection Set.
 * Returns a new Set (does not mutate the original).
 */
export function toggleContact(selected, id) {
  const next = new Set(selected);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  return next;
}

/**
 * Parse a raw amount string/number from a transaction into a positive float
 * suitable for pre-filling the split amount input.
 */
export function parseTransactionAmount(amount) {
  return Math.abs(parseFloat(amount) || 0);
}

/**
 * Format a share amount as a locale string with two decimal places.
 */
export function formatShare(share) {
  return share.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
