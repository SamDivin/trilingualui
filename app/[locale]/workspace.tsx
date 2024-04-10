"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  locales,
  languageNames,
  dictionaries,
  currency,
  date,
  records,
  type Locale,
} from "../../src/shared/i18n";
export default function Workspace({ locale }: { locale: Locale }) {
  const d = dictionaries[locale],
    [section, setSection] = useState(0),
    [amount, setAmount] = useState("25000"),
    [saved, setSaved] = useState(false);
  useEffect(() => {
    document.documentElement.lang = locale;
    const read = () => {
      const tab = new URLSearchParams(location.search).get("section");
      setSection(tab === "activity" ? 1 : tab === "accessibility" ? 2 : 0);
    };
    read();
    window.addEventListener("popstate", read);
    try {
      const a = localStorage.getItem("twese.local-plan");
      if (a && /^\d{1,9}$/.test(a)) setAmount(a);
    } catch {}
    return () => window.removeEventListener("popstate", read);
  }, [locale]);
  function navigate(index: number) {
    setSection(index);
    const url = new URL(location.href);
    if (index)
      url.searchParams.set(
        "section",
        index === 1 ? "activity" : "accessibility",
      );
    else url.searchParams.delete("section");
    history.replaceState({}, "", url);
  }
  return (
    <div lang={locale} className="shell">
      <a href="#main" className="skip">
        {d.skip}
      </a>
      <header className="header">
        <Link className="brand" href={"/" + locale + "/"}>
          <span className="brand-mark">↗</span>
          <span>
            <b>{d.brand}</b>
            <small>{d.tagline}</small>
          </span>
        </Link>
        <nav aria-label={d.summary} className="dock">
          {d.nav.map((label, i) => (
            <button
              key={i}
              aria-current={section === i ? "page" : undefined}
              className={section === i ? "active" : ""}
              onClick={() => navigate(i)}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="language-picker" role="group" aria-label={d.language}>
          {locales.map((l) => (
            <Link
              href={
                "/" +
                l +
                "/" +
                (section
                  ? "?section=" + (section === 1 ? "activity" : "accessibility")
                  : "")
              }
              key={l}
              lang={l}
              hrefLang={l}
              aria-label={languageNames[l]}
              aria-current={l === locale ? "true" : undefined}
              className={l === locale ? "selected" : ""}
