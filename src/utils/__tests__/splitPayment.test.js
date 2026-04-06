import { describe, it, expect } from "vitest";
import {
  parseAmount,
  calcPerPerson,
  toggleContact,
  canSubmit,
  buildSplitResult,
} from "../splitPayment";

// ─── parseAmount ────────────────────────────────────────────────────────────

describe("parseAmount", () => {
  it("parses a plain number string", () => {
    expect(parseAmount("300")).toBe(300);
  });

  it("parses a decimal string", () => {
    expect(parseAmount("99.99")).toBeCloseTo(99.99);
  });

  it("returns 0 for an empty string", () => {
    expect(parseAmount("")).toBe(0);
  });

  it("returns 0 for non-numeric input", () => {
    expect(parseAmount("abc")).toBe(0);
  });

  it("returns 0 for negative input", () => {
    expect(parseAmount("-50")).toBe(0);
  });

  it("returns 0 for zero string", () => {
    expect(parseAmount("0")).toBe(0);
  });

  it("handles the absolute value of a transaction (negative amount stored)", () => {
    // p2pPayments store negative amounts for outgoing; the component calls
    // Math.abs before initialising the input — parseAmount then receives a
    // positive string like "2500"
    expect(parseAmount(String(Math.abs(-2500)))).toBe(2500);
  });
});

// ─── calcPerPerson ───────────────────────────────────────────────────────────

describe("calcPerPerson", () => {
  it("splits evenly among two people", () => {
    expect(calcPerPerson(300, 2)).toBe(150);
  });

  it("splits evenly among three people", () => {
    expect(calcPerPerson(900, 3)).toBe(300);
  });

  it("handles a single participant (full amount)", () => {
    expect(calcPerPerson(500, 1)).toBe(500);
  });

  it("returns a decimal share when not evenly divisible", () => {
    expect(calcPerPerson(100, 3)).toBeCloseTo(33.333);
  });

  it("returns 0 when participant count is 0", () => {
    expect(calcPerPerson(300, 0)).toBe(0);
  });

  it("returns 0 when total is 0", () => {
    expect(calcPerPerson(0, 3)).toBe(0);
  });

  it("returns 0 when both total and count are 0", () => {
    expect(calcPerPerson(0, 0)).toBe(0);
  });

  it("handles large amounts accurately", () => {
    expect(calcPerPerson(10000, 4)).toBe(2500);
  });
});

// ─── toggleContact ───────────────────────────────────────────────────────────

describe("toggleContact", () => {
  it("adds an id that is not already selected", () => {
    expect(toggleContact([1, 2], 3)).toEqual([1, 2, 3]);
  });

  it("removes an id that is already selected", () => {
    expect(toggleContact([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it("adds to an empty list", () => {
    expect(toggleContact([], 5)).toEqual([5]);
  });

  it("does not mutate the original array", () => {
    const original = [1, 2];
    toggleContact(original, 3);
    expect(original).toEqual([1, 2]);
  });

  it("toggling the only selected id leaves an empty list", () => {
    expect(toggleContact([4], 4)).toEqual([]);
  });

  it("re-adding a previously removed id appends it at the end", () => {
    const after = toggleContact(toggleContact([1, 2], 2), 2);
    expect(after).toEqual([1, 2]);
  });
});

// ─── canSubmit ───────────────────────────────────────────────────────────────

describe("canSubmit", () => {
  it("returns true when total > 0 and count > 0", () => {
    expect(canSubmit(300, 2)).toBe(true);
  });

  it("returns false when total is 0", () => {
    expect(canSubmit(0, 2)).toBe(false);
  });

  it("returns false when count is 0", () => {
    expect(canSubmit(300, 0)).toBe(false);
  });

  it("returns false when both are 0", () => {
    expect(canSubmit(0, 0)).toBe(false);
  });
});

// ─── buildSplitResult ────────────────────────────────────────────────────────

const mockContacts = [
  { id: 1, name: "Alice", handle: "@alice", avatar: "AL", color: "#aaa" },
  { id: 2, name: "Bob", handle: "@bob", avatar: "BO", color: "#bbb" },
  { id: 3, name: "Carol", handle: "@carol", avatar: "CA", color: "#ccc" },
];

describe("buildSplitResult", () => {
  it("returns one entry per selected contact", () => {
    const result = buildSplitResult(mockContacts, [1, 2], 200);
    expect(result).toHaveLength(2);
  });

  it("attaches the correct contact object to each entry", () => {
    const result = buildSplitResult(mockContacts, [1, 3], 300);
    expect(result[0].contact).toEqual(mockContacts[0]);
    expect(result[1].contact).toEqual(mockContacts[2]);
  });

  it("sets the correct equal share for each entry", () => {
    const result = buildSplitResult(mockContacts, [1, 2, 3], 900);
    result.forEach((r) => expect(r.share).toBe(300));
  });

  it("returns an empty array when no contacts are selected", () => {
    expect(buildSplitResult(mockContacts, [], 300)).toEqual([]);
  });

  it("handles non-divisible totals with a consistent floating-point share", () => {
    const result = buildSplitResult(mockContacts, [1, 2, 3], 100);
    const expected = 100 / 3;
    result.forEach((r) => expect(r.share).toBeCloseTo(expected));
  });

  it("returns share of 0 when total is 0", () => {
    const result = buildSplitResult(mockContacts, [1, 2], 0);
    result.forEach((r) => expect(r.share).toBe(0));
  });
});
