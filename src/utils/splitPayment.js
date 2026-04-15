/**
 * Returns the per-person share for a split payment.
 * Returns 0 when there are no participants or the total is zero.
 */
export function calculateShare(total, count) {
  if (count <= 0 || total <= 0) return 0;
  return total / count;
}

/**
 * Toggles a contact id in the selected array.
 * Returns a new array — does not mutate the original.
 */
export function toggleContact(selected, id) {
  if (selected.includes(id)) {
    return selected.filter((x) => x !== id);
  }
  return [...selected, id];
}

/**
 * Returns true when the user has chosen at least one contact
 * and entered a positive amount — i.e. the split can be confirmed.
 */
export function canConfirm(count, total) {
  return count > 0 && total > 0;
}

/**
 * Derives the initial amount string from a transaction.
 * Transactions use negative numbers for outgoing payments.
 */
export function initAmount(transactionAmount) {
  return Math.abs(transactionAmount);
}
