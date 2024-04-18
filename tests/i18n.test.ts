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
        new Intl.NumberFormat(intlLocales[l], {
          style: "currency",
          currency: "RWF",
          maximumFractionDigits: 0,
        }).format(v),
      );
  expect(currency(0n,"rw")).toBe("RF\u00a00");
  expect(currency(1234567n,"rw")).toBe("RF\u00a01.234.567");
  expect(currency(9007199254740993n,"rw")).toBe("RF\u00a09.007.199.254.740.993");
  expect(currency(1234567, "fr")).not.toBe(currency(1234567, "en"));
});
it("dates explicitly format in Kigali independently of process timezone", () => {
  for (const l of ["en", "fr"] as const)
    expect(date("2024-04-19T23:30:00Z", l)).toBe(
      new Intl.DateTimeFormat(intlLocales[l], {
        dateStyle: "long",
        timeZone: "Africa/Kigali",
      }).format(new Date("2024-04-20T01:30:00+02:00")),
    );
  expect(date("2024-04-19T23:30:00Z","rw")).toBe("2024 Mata 20");
  expect(date("2024-12-31T23:30:00Z","rw")).toBe("2025 Mutarama 1");
  expect(date("2024-04-19T23:30:00Z", "en")).toContain("20");
});
it("all illustrative movement labels/statuses exist in every locale", () => {
  for (const l of locales)
    for (const r of records) {
      expect(dictionaries[l][r.kind]).toBeTruthy();
      expect(dictionaries[l][r.status]).toBeTruthy();
      expect(Number.isSafeInteger(r.amount)).toBe(true);
    }
});
