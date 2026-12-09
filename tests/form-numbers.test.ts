import { describe, expect, it } from "vitest";
import { refuseNonWholeNumbers, retypedNumber, wholeNumber } from "../src/admin/form-numbers";
import { adminText } from "../src/admin/i18n";

describe("admin number fields", () => {
  it("accepts whole numbers of 0 or more, also as text", () => {
    expect(wholeNumber(0)).toBe(0);
    expect(wholeNumber(12)).toBe(12);
    expect(wholeNumber(" 12 ")).toBe(12);
    expect(wholeNumber(100_000)).toBe(100_000);
  });

  it("treats empty and missing as not sent", () => {
    expect(wholeNumber(undefined)).toBeUndefined();
    expect(wholeNumber(null)).toBeUndefined();
    expect(wholeNumber("")).toBeUndefined();
    expect(wholeNumber("  ")).toBeUndefined();
  });

  it("refuses decimals, negatives, non-numbers and unsafe integers", () => {
    for (const value of [12.5, "12.5", 0.1, -1, "-3", Number.NaN, Infinity, "abc", true, [], {}, 2 ** 53]) {
      expect(wholeNumber(value), String(value)).toBeNull();
    }
  });

  it("names each refused field with what was sent", () => {
    const t = adminText(null);
    expect(refuseNonWholeNumbers(t, [["Places", 12.5], ["Hours", 4], ["Days", ""], ["Most", "x".repeat(40)]])).toEqual([
      "“Places” takes a whole number (0, 1, 2 …), not 12.5.",
      `“Most” takes a whole number (0, 1, 2 …), not ${"x".repeat(23)}….`,
    ]);
  });

  it("shows a refused value again only when a number input can hold it", () => {
    expect(retypedNumber(12.5)).toBe(12.5);
    expect(retypedNumber("1.5")).toBe(1.5);
    expect(retypedNumber("abc")).toBeUndefined();
    expect(retypedNumber(Number.NaN)).toBeUndefined();
    expect(retypedNumber("")).toBeUndefined();
  });
});
