/**
 * Calculate the per-person share for a split payment.
 *
 * @param {number} total - The total amount to split (must be > 0)
 * @param {number} contactCount - Number of contacts selected (must be >= 1)
 * @returns {number} Amount each person (including the initiator) owes
 */
export function calculateShare(total, contactCount) {
  if (typeof total !== "number" || typeof contactCount !== "number") {
    throw new TypeError("total and contactCount must be numbers");
  }
  if (total <= 0) throw new RangeError("total must be greater than 0");
  if (contactCount < 1) throw new RangeError("contactCount must be at least 1");
  if (!Number.isFinite(total)) throw new RangeError("total must be finite");

  const people = contactCount + 1; // contacts + the initiating user
  return total / people;
}

/**
 * Format a share amount as a localised rupee string.
 *
 * @param {number} amount
 * @returns {string} e.g. "₹1,666.67"
 */
export function formatShare(amount) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

/**
 * Determine whether enough inputs are present to compute a share.
 *
 * @param {string|number} amount - Raw value from the input field
 * @param {number} contactCount - Number of selected contacts
 * @returns {boolean}
 */
export function canSplit(amount, contactCount) {
  const total = parseFloat(amount);
  return Number.isFinite(total) && total > 0 && contactCount >= 1;
}
