import { describe, it, expect } from "vitest";
import {
  calculateShare,
  toggleContact,
  parseTransactionAmount,
  formatShare,
} from "../splitPayment";

// ─── calculateShare ───────────────────────────────────────────────────────────

describe("calculateShare", () => {
  it("divides total evenly among 2 people", () => {
    expect(calculateShare(1000, 2)).toBe(500);
  });

  it("divides total evenly among 3 people", () => {
    expect(calculateShare(900, 3)).toBe(300);
  });

  it("returns a fractional share when not evenly divisible", () => {
    expect(calculateShare(100, 3)).toBeCloseTo(33.333, 3);
  });

  it("returns 0 when count is 0 (no contacts selected)", () => {
    expect(calculateShare(1000, 0)).toBe(0);
  });

  it("returns 0 when total is 0", () => {
    expect(calculateShare(0, 3)).toBe(0);
  });

  it("handles a single contact (share equals total)", () => {
    expect(calculateShare(2500, 1)).toBe(2500);
  });

  it("handles all 6 contacts from the contacts list", () => {
    expect(calculateShare(6000, 6)).toBe(1000);
  });

  it("handles decimal totals", () => {
    expect(calculateShare(100.50, 2)).toBeCloseTo(50.25);
  });

  it("does not mutate inputs (returns a new number each call)", () => {
    const first = calculateShare(300, 3);
    const second = calculateShare(300, 3);
    expect(first).toBe(second);
  });

  it("returns 0 when count is negative", () => {
    expect(calculateShare(1000, -1)).toBe(0);
  });
});

// ─── toggleContact ────────────────────────────────────────────────────────────

describe("toggleContact", () => {
  it("adds a contact id that is not in the set", () => {
    const result = toggleContact(new Set(), 1);
    expect(result.has(1)).toBe(true);
    expect(result.size).toBe(1);
  });

  it("removes a contact id that is already in the set", () => {
    const result = toggleContact(new Set([1, 2]), 1);
    expect(result.has(1)).toBe(false);
    expect(result.size).toBe(1);
  });

  it("does not mutate the original set", () => {
    const original = new Set([1, 2]);
    toggleContact(original, 3);
    expect(original.size).toBe(2);
    expect(original.has(3)).toBe(false);
  });

  it("returns a new Set instance", () => {
    const original = new Set([1]);
    const result = toggleContact(original, 2);
    expect(result).not.toBe(original);
  });

  it("can toggle multiple contacts independently", () => {
    let sel = new Set();
    sel = toggleContact(sel, 1);
    sel = toggleContact(sel, 3);
    sel = toggleContact(sel, 5);
    expect(sel).toEqual(new Set([1, 3, 5]));
  });

  it("toggling the same id twice returns to the original state", () => {
    const original = new Set([2, 4]);
    const after = toggleContact(toggleContact(original, 4), 4);
    expect(after).toEqual(original);
  });

  it("works on an empty set with any id", () => {
    const result = toggleContact(new Set(), 99);
    expect(result).toEqual(new Set([99]));
  });

  it("selecting all 6 contacts results in a set of size 6", () => {
    let sel = new Set();
    [1, 2, 3, 4, 5, 6].forEach((id) => {
      sel = toggleContact(sel, id);
    });
    expect(sel.size).toBe(6);
  });
});

// ─── parseTransactionAmount ───────────────────────────────────────────────────

describe("parseTransactionAmount", () => {
  it("converts a negative transaction amount to positive", () => {
    expect(parseTransactionAmount(-2500)).toBe(2500);
  });

  it("keeps a positive amount unchanged", () => {
    expect(parseTransactionAmount(850)).toBe(850);
  });

  it("handles a numeric string", () => {
    expect(parseTransactionAmount("-320")).toBe(320);
  });

  it("returns 0 for an empty string", () => {
    expect(parseTransactionAmount("")).toBe(0);
  });

  it("returns 0 for undefined/NaN input", () => {
    expect(parseTransactionAmount(undefined)).toBe(0);
    expect(parseTransactionAmount("abc")).toBe(0);
  });

  it("handles zero", () => {
    expect(parseTransactionAmount(0)).toBe(0);
  });

  it("handles decimal amounts", () => {
    expect(parseTransactionAmount(-99.99)).toBeCloseTo(99.99);
  });
});

// ─── formatShare ─────────────────────────────────────────────────────────────

describe("formatShare", () => {
  it("formats a whole number with two decimal places", () => {
    expect(formatShare(500)).toBe("500.00");
  });

  it("formats a decimal value", () => {
    expect(formatShare(33.333333)).toBe("33.33");
  });

  it("formats zero as '0.00'", () => {
    expect(formatShare(0)).toBe("0.00");
  });

  it("adds thousands separator for large amounts", () => {
    expect(formatShare(1000)).toBe("1,000.00");
  });

  it("rounds to two decimal places", () => {
    // 100/3 ≈ 33.3333... → '33.33'
    expect(formatShare(100 / 3)).toBe("33.33");
  });
});
