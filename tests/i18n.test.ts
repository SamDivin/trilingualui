import { it, expect } from "vitest";
import {
  locales,
  dictionaries,
  isLocale,
  currency,
  date,
  intlLocales,
  records,
} from "../src/shared/i18n.js";
it("all typed dictionaries contain exactly the same keys and non-empty localized strings", () => {
  const keys = Object.keys(dictionaries.en).sort();
  for (const locale of locales) {
    expect(Object.keys(dictionaries[locale]).sort()).toEqual(keys);
    for (const v of Object.values(dictionaries[locale]))
      if (Array.isArray(v))
        expect(v.every((s) => typeof s === "string" && s.length > 0)).toBe(
          true,
        );
      else expect(typeof v === "string" && v.length > 0).toBe(true);
  }
});
it("only supported locale slugs are accepted", () => {
  for (const l of locales) expect(isLocale(l)).toBe(true);
  for (const l of ["EN", "de", "../fr", "en-US", ""])
    expect(isLocale(l)).toBe(false);
});
it("locale currency uses Intl for EN/FR and deterministic Kinyarwanda zero-decimal grouping", () => {
  for (const l of ["en", "fr"] as const)
    for (const v of [0n, 1234567n, 9007199254740993n])
      expect(currency(v, l)).toBe(
