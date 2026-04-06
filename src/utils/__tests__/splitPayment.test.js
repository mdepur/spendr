import { describe, it, expect } from "vitest";
import { calculateShare, formatShare, canSplit } from "../splitPayment";

// ---------------------------------------------------------------------------
// calculateShare
// ---------------------------------------------------------------------------
describe("calculateShare", () => {
  it("splits evenly between 2 people (1 contact + initiator)", () => {
    expect(calculateShare(1000, 1)).toBe(500);
  });

  it("splits evenly between 3 people (2 contacts + initiator)", () => {
    expect(calculateShare(3000, 2)).toBe(1000);
  });

  it("splits evenly between 4 people (3 contacts + initiator)", () => {
    expect(calculateShare(2500, 3)).toBeCloseTo(625, 5);
  });

  it("handles decimal totals correctly", () => {
    expect(calculateShare(100.5, 1)).toBeCloseTo(50.25, 5);
  });

  it("produces fractional shares when not evenly divisible", () => {
    // ₹100 ÷ 3 people = 33.333…
    expect(calculateShare(100, 2)).toBeCloseTo(33.333, 3);
  });

  it("works with a single large amount", () => {
    expect(calculateShare(6000, 5)).toBe(1000);
  });

  it("throws RangeError when total is zero", () => {
    expect(() => calculateShare(0, 1)).toThrow(RangeError);
  });

  it("throws RangeError when total is negative", () => {
    expect(() => calculateShare(-500, 1)).toThrow(RangeError);
  });

  it("throws RangeError when contactCount is zero", () => {
    expect(() => calculateShare(1000, 0)).toThrow(RangeError);
  });

  it("throws RangeError when contactCount is negative", () => {
    expect(() => calculateShare(1000, -1)).toThrow(RangeError);
  });

  it("throws TypeError when total is not a number", () => {
    expect(() => calculateShare("1000", 1)).toThrow(TypeError);
  });

  it("throws TypeError when contactCount is not a number", () => {
    expect(() => calculateShare(1000, "2")).toThrow(TypeError);
  });

  it("throws RangeError for Infinity total", () => {
    expect(() => calculateShare(Infinity, 1)).toThrow(RangeError);
  });
});

// ---------------------------------------------------------------------------
// formatShare
// ---------------------------------------------------------------------------
describe("formatShare", () => {
  it("formats a whole number with two decimal places", () => {
    expect(formatShare(500)).toBe("₹500.00");
  });

  it("formats a fractional amount to two decimal places", () => {
    // en-IN locale may use commas for thousands; just check prefix + decimals
    const result = formatShare(33.333333);
    expect(result.startsWith("₹")).toBe(true);
    expect(result).toMatch(/33\.33$/);
  });

  it("formats a large amount with correct separators", () => {
    const result = formatShare(12500);
    expect(result.startsWith("₹")).toBe(true);
    expect(result).toContain("12");
    expect(result).toContain("500.00");
  });

  it("rounds to 2 decimal places (half-up)", () => {
    // 1000 / 3 = 333.333… → should round to 333.33
    const share = calculateShare(1000, 2);
    expect(formatShare(share)).toMatch(/333\.33$/);
  });
});

// ---------------------------------------------------------------------------
// canSplit
// ---------------------------------------------------------------------------
describe("canSplit", () => {
  it("returns true when amount is valid and at least 1 contact is selected", () => {
    expect(canSplit("1000", 1)).toBe(true);
    expect(canSplit(2500, 3)).toBe(true);
  });

  it("returns false when no contacts are selected", () => {
    expect(canSplit("1000", 0)).toBe(false);
  });

  it("returns false when amount is empty string", () => {
    expect(canSplit("", 2)).toBe(false);
  });

  it("returns false when amount is zero", () => {
    expect(canSplit("0", 2)).toBe(false);
    expect(canSplit(0, 2)).toBe(false);
  });

  it("returns false when amount is negative", () => {
    expect(canSplit("-500", 2)).toBe(false);
  });

  it("returns false when amount is NaN string", () => {
    expect(canSplit("abc", 2)).toBe(false);
  });

  it("returns false when both inputs are invalid", () => {
    expect(canSplit("", 0)).toBe(false);
  });

  it("returns true for fractional amounts", () => {
    expect(canSplit("99.99", 1)).toBe(true);
  });

  it("returns false for contact count of -1", () => {
    expect(canSplit("500", -1)).toBe(false);
  });
});
