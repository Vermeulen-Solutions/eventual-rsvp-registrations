/**
 * Number fields of the admin forms. EmDash 1.7 lets Block Kit number inputs take decimals
 * (step "any"), and scripts can send any JSON. Every number setting here counts whole things
 * (places, hours, days), and some treat 0 as "off" or "no limit", so a value that is not a whole
 * number of 0 or more is refused with a message instead of being replaced by a default or by 0.
 */
import type { AdminText } from "./i18n";

/** undefined: left empty or not sent; a number: a whole number ≥ 0; null: anything else. */
export function wholeNumber(value: unknown): number | null | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === "string") {
    if (!value.trim()) return undefined;
  } else if (typeof value !== "number") {
    return null;
  }
  const n = Number(value);
  return Number.isSafeInteger(n) && n >= 0 ? n : null;
}

/** A refusal message for each field whose value is not a whole number (empty: all fine). */
export function refuseNonWholeNumbers(t: AdminText, fields: Array<[label: string, value: unknown]>): string[] {
  return fields
    .filter(([, value]) => wholeNumber(value) === null)
    .map(([label, value]) => t.wholeNumberNeeded(label, shownValue(value)));
}

/** What was sent, short enough for a message. */
function shownValue(value: unknown): string {
  const text = typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : JSON.stringify(value) ?? "";
  return text.length > 24 ? `${text.slice(0, 23)}…` : text;
}

/** A sent value worth showing again in a number input (which only takes a number). */
export function retypedNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
  return undefined;
}
