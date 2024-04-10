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
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <span className="eyebrow">{d.eyebrow}</span>
            <h1>
              {d.title[0]}
              <br />
              <em>{d.title[1]}</em>
            </h1>
          </div>
          <div className="hero-copy">
            <span className="pill">● {d.status}</span>
            <p>{d.intro}</p>
            <small>{d.welcome}</small>
          </div>
        </section>
        <section className="stats" aria-label={d.summary}>
          <article className="stat">
            <span className="eyebrow">{d.balance}</span>
            <strong>{currency(145000, locale)}</strong>
            <small>{d.balanceHint}</small>
          </article>
          <article className="stat">
            <span className="eyebrow">{d.goal}</span>
            <strong>{currency(300000, locale)}</strong>
            <small>{d.goalHint}</small>
          </article>
          <article className="stat">
            <span className="eyebrow">{d.next}</span>
            <strong className="date-stat">
              {date("2024-04-20T10:00:00Z", locale)}
            </strong>
            <small>{d.nextHint}</small>
          </article>
        </section>
        <div className="workspace">
          <aside>
            <section className="together">
              <span className="eyebrow">{d.circle}</span>
              <svg viewBox="0 0 220 175" aria-hidden="true">
                <circle
                  cx="110"
                  cy="83"
                  r="58"
                  fill="none"
                  stroke="#e8e5bd55"
                  strokeDasharray="3 5"
                />
                <path
                  d="M52 89Q110 10 168 89M52 89q58 79 116 0"
                  stroke="#e7e4b5"
                  strokeWidth="2"
                  fill="none"
                />
                {[
                  [110, 25],
                  [165, 102],
                  [55, 102],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r="23"
                      fill={["#dad9b9", "#c5d3be", "#e7dac0"][i]}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#3d5447"
                    >
                      {["RW", "EN", "FR"][i]}
                    </text>
                  </g>
                ))}
              </svg>
