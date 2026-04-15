import { describe, it, expect } from "vitest";
import {
  calculateShare,
  toggleContact,
  canConfirm,
  initAmount,
} from "../splitPayment";

// ---------------------------------------------------------------------------
// calculateShare
// ---------------------------------------------------------------------------
describe("calculateShare", () => {
  it("divides total evenly among participants", () => {
    expect(calculateShare(300, 3)).toBe(100);
  });

  it("handles uneven splits without rounding", () => {
    // caller is responsible for display rounding; the function returns exact value
    expect(calculateShare(100, 3)).toBeCloseTo(33.333, 3);
  });

  it("returns 0 when count is 0", () => {
    expect(calculateShare(500, 0)).toBe(0);
  });

  it("returns 0 when total is 0", () => {
    expect(calculateShare(0, 3)).toBe(0);
  });

  it("returns 0 when both total and count are 0", () => {
    expect(calculateShare(0, 0)).toBe(0);
  });

  it("returns 0 for negative count", () => {
    expect(calculateShare(300, -1)).toBe(0);
  });

  it("returns 0 for negative total", () => {
    expect(calculateShare(-300, 3)).toBe(0);
  });

  it("works for a single participant", () => {
    expect(calculateShare(250, 1)).toBe(250);
  });

  it("works for two participants", () => {
    expect(calculateShare(1000, 2)).toBe(500);
  });

  it("works for fractional totals", () => {
    expect(calculateShare(99.99, 3)).toBeCloseTo(33.33, 2);
  });
});

// ---------------------------------------------------------------------------
// toggleContact
// ---------------------------------------------------------------------------
describe("toggleContact", () => {
  it("adds an id that is not yet selected", () => {
    expect(toggleContact([], 1)).toEqual([1]);
  });

  it("removes an id that is already selected", () => {
    expect(toggleContact([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it("does not mutate the original array", () => {
    const original = [1, 2];
    toggleContact(original, 3);
    expect(original).toEqual([1, 2]);
  });

  it("can deselect the only selected contact", () => {
    expect(toggleContact([5], 5)).toEqual([]);
  });

  it("adds a contact when the list is non-empty and id is absent", () => {
    expect(toggleContact([1, 3], 2)).toEqual([1, 3, 2]);
  });

  it("preserves order when removing a contact from the middle", () => {
    expect(toggleContact([1, 2, 3, 4], 3)).toEqual([1, 2, 4]);
  });

  it("preserves order when removing a contact from the start", () => {
    expect(toggleContact([1, 2, 3], 1)).toEqual([2, 3]);
  });

  it("preserves order when removing a contact from the end", () => {
    expect(toggleContact([1, 2, 3], 3)).toEqual([1, 2]);
  });
});

// ---------------------------------------------------------------------------
// canConfirm
// ---------------------------------------------------------------------------
describe("canConfirm", () => {
  it("returns true when contacts are selected and amount is positive", () => {
    expect(canConfirm(2, 500)).toBe(true);
  });

  it("returns false when no contacts are selected", () => {
    expect(canConfirm(0, 500)).toBe(false);
  });

  it("returns false when amount is 0", () => {
    expect(canConfirm(2, 0)).toBe(false);
  });

  it("returns false when both count and amount are 0", () => {
    expect(canConfirm(0, 0)).toBe(false);
  });

  it("returns true for exactly one contact and a non-zero amount", () => {
    expect(canConfirm(1, 0.01)).toBe(true);
  });

  it("returns false for negative amount", () => {
    expect(canConfirm(2, -100)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// initAmount
// ---------------------------------------------------------------------------
describe("initAmount", () => {
  it("converts a negative transaction amount to positive", () => {
    expect(initAmount(-2500)).toBe(2500);
  });

  it("keeps a positive transaction amount unchanged", () => {
    expect(initAmount(850)).toBe(850);
  });

  it("handles zero", () => {
    expect(initAmount(0)).toBe(0);
  });

  it("works with fractional amounts", () => {
    expect(initAmount(-127.43)).toBeCloseTo(127.43, 2);
  });
});
