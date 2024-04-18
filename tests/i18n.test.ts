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
