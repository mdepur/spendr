import { describe, it, expect } from 'vitest';
import { calculateShare, toggleContact, formatAmount } from '../utils/splitCalc';

// ─── calculateShare ───────────────────────────────────────────────────────────

describe('calculateShare', () => {
  it('splits evenly among 2 people', () => {
    expect(calculateShare(1000, 2)).toBe(500);
  });

  it('splits evenly among 3 people', () => {
    expect(calculateShare(900, 3)).toBe(300);
  });

  it('returns full amount when only 1 person', () => {
    expect(calculateShare(450, 1)).toBe(450);
  });

  it('returns 0 when count is 0 (no one selected)', () => {
    expect(calculateShare(500, 0)).toBe(0);
  });

  it('returns 0 when count is negative', () => {
    expect(calculateShare(500, -1)).toBe(0);
  });

  it('handles a zero total', () => {
    expect(calculateShare(0, 3)).toBe(0);
  });

  it('handles decimal totals correctly', () => {
    expect(calculateShare(100, 3)).toBeCloseTo(33.333, 3);
  });

  it('handles large amounts', () => {
    expect(calculateShare(25000, 4)).toBe(6250);
  });
});

// ─── toggleContact ────────────────────────────────────────────────────────────

describe('toggleContact', () => {
  it('adds a contact when not already selected', () => {
    expect(toggleContact([], 1)).toEqual([1]);
  });

  it('removes a contact when already selected', () => {
    expect(toggleContact([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it('does not mutate the original array', () => {
    const original = [1, 2];
    toggleContact(original, 3);
    expect(original).toEqual([1, 2]);
  });

  it('adds a second contact to an existing selection', () => {
    expect(toggleContact([1], 3)).toEqual([1, 3]);
  });

  it('removes the only contact leaving an empty array', () => {
    expect(toggleContact([5], 5)).toEqual([]);
  });

  it('toggling the same contact twice returns original selection', () => {
    const after1 = toggleContact([1, 2], 3);
    const after2 = toggleContact(after1, 3);
    expect(after2).toEqual([1, 2]);
  });
});

// ─── formatAmount ─────────────────────────────────────────────────────────────

describe('formatAmount', () => {
  it('formats a whole number with two decimal places', () => {
    expect(formatAmount(500)).toBe('500.00');
  });

  it('formats a decimal amount', () => {
    expect(formatAmount(33.333333)).toBe('33.33');
  });

  it('formats zero', () => {
    expect(formatAmount(0)).toBe('0.00');
  });

  it('formats large amounts with comma separators', () => {
    expect(formatAmount(25000)).toBe('25,000.00');
  });

  it('formats a per-person share from a 3-way split of 1000', () => {
    const share = calculateShare(1000, 3);
    // 333.333... rounds to 333.33
    expect(formatAmount(share)).toBe('333.33');
  });
});

// ─── Integration: full split flow ─────────────────────────────────────────────

describe('full split flow', () => {
  it('selecting contacts and calculating shares works end-to-end', () => {
    let selected = [];
    selected = toggleContact(selected, 1);
    selected = toggleContact(selected, 3);
    selected = toggleContact(selected, 5);

    const total = 2500;
    const share = calculateShare(total, selected.length);

    expect(selected).toHaveLength(3);
    expect(share).toBeCloseTo(833.333, 3);
    expect(formatAmount(share)).toBe('833.33');
  });

  it('deselecting a contact recalculates shares correctly', () => {
    let selected = [1, 2, 3];
    selected = toggleContact(selected, 2); // remove contact 2

    const share = calculateShare(900, selected.length);
    expect(selected).toEqual([1, 3]);
    expect(share).toBe(450);
  });

  it('clearing all contacts gives zero share', () => {
    let selected = [1];
    selected = toggleContact(selected, 1);

    expect(selected).toHaveLength(0);
    expect(calculateShare(1000, selected.length)).toBe(0);
  });
});
