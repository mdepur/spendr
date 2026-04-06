/**
 * Parse a raw string input into a non-negative number.
 * Returns 0 for empty, non-numeric, or negative input.
 */
export function parseAmount(raw) {
  const n = parseFloat(raw);
  return isFinite(n) && n >= 0 ? n : 0;
}

/**
 * Calculate the per-person share.
 * Returns 0 when there are no participants or the total is 0.
 */
export function calcPerPerson(total, participantCount) {
  if (participantCount <= 0 || total <= 0) return 0;
  return total / participantCount;
}

/**
 * Toggle a contact id in/out of the selected set.
 * Returns a new array — does not mutate the original.
 */
export function toggleContact(selectedIds, id) {
  return selectedIds.includes(id)
    ? selectedIds.filter((x) => x !== id)
    : [...selectedIds, id];
}

/**
 * Return true when the "Request" action can be submitted.
 */
export function canSubmit(total, participantCount) {
  return total > 0 && participantCount > 0;
}

/**
 * Build the full split result: each participant and their share.
 * contacts is the full contacts array; selectedIds is the active subset.
 */
export function buildSplitResult(contacts, selectedIds, total) {
  const perPerson = calcPerPerson(total, selectedIds.length);
  return selectedIds.map((id) => {
    const contact = contacts.find((c) => c.id === id);
    return { contact, share: perPerson };
  });
}
