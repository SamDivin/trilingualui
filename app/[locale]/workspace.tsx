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
              <h2>
                {d.circleTitle[0]}
                <br />
                {d.circleTitle[1]}
              </h2>
              <p>{d.circleCopy}</p>
              <div className="dark-rule">
                EN / RW / FR <span>↗</span>
              </div>
              <small>{d.localeNote}</small>
            </section>
            <section className="card aside-note">
              <span className="eyebrow">{d.inclusive}</span>
              <h2>{d.rule}</h2>
              <p>{d.localeNote}</p>
            </section>
          </aside>
          <div className="main-stack">
            {section === 2 ? (
              <section className="card">
                <span className="eyebrow">{d.nav[2]}</span>
                <h2>{d.accessTitle}</h2>
                <p>{d.accessCopy}</p>
                <ol className="principles">
                  {d.accessPoints.map((p, i) => (
                    <li key={p}>
                      <span>0{i + 1}</span>
                      <h3>{p}</h3>
                    </li>
                  ))}
                </ol>
                <div className="format-example">
                  <span>{d.numberExample}</span>
                  <strong>{currency(1234567, locale)}</strong>
                  <span>{d.dateExample}</span>
                  <strong>{date("2024-04-20T10:00:00Z", locale)}</strong>
                </div>
                <button className="text-button" onClick={() => navigate(0)}>
                  {d.close} ↗
                </button>
              </section>
            ) : (
              <section className="card">
                <div className="card-head">
                  <div>
                    <span className="eyebrow">{d.activity}</span>
                    <h2>{d.activityTitle}</h2>
                  </div>
                  <span className="roundel">↙</span>
                </div>
                <div className="activity-list">
                  {(section === 1 ? records : records.slice(0, 2)).map((r) => (
                    <article className="movement" key={r.id}>
                      <span className={"movement-icon " + r.kind}>
                        {r.kind === "contribution" ? "+" : "↗"}
                      </span>
                      <div>
                        <h3>{d[r.kind]}</h3>
                        <time dateTime={r.date}>{date(r.date, locale)}</time>
                      </div>
                      <div className="movement-value">
                        <strong>{currency(r.amount, locale)}</strong>
                        <span className={"pill " + r.status}>
                          {d[r.status]}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
                <p className="fine">{d.notice}</p>
              </section>
            )}
            <section className="language-note">
              <span className="eyebrow">{d.settingsTitle}</span>
              <h2>{d.accessTitle}</h2>
              <p>{d.settingsCopy}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={
                      "/" +
                      l +
                      "/" +
                      (section
                        ? "?section=" +
                          (section === 1 ? "activity" : "accessibility")
                        : "")
                    }
                    lang={l}
                    className={
                      "language-tile " + (l === locale ? "active" : "")
                    }
                  >
                    <span>{l.toUpperCase()}</span>
                    <b>{languageNames[l]}</b>
                    <span>↗</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <aside>
            <section className="card">
              <span className="eyebrow">{d.action}</span>
              <h2>{d.actionTitle}</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  try {
                    localStorage.setItem("twese.local-plan", amount);
                    setSaved(true);
                  } catch {
                    setSaved(false);
                  }
                }}
              >
                <label htmlFor="plan">{d.monthly}</label>
                <select
                  id="plan"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setSaved(false);
                  }}
                  aria-label={d.chooseAmount}
                >
                  {[5000, 10000, 25000, 50000].map((a) => (
                    <option key={a} value={a}>
                      {currency(a, locale)}
                    </option>
                  ))}
                </select>
                <div className="plan-amount">
                  <span>RWF</span>
                  <strong>{currency(Number(amount), locale)}</strong>
                </div>
                <button type="submit" className="cta">
                  {d.save}
                  <span>↗</span>
                </button>
              </form>
              {saved && (
                <div role="status" className="save-notice">
                  <b>{d.saved}</b>
                  <p>{d.savedDetail}</p>
                </div>
              )}
              <p className="fine">{d.notice}</p>
            </section>
            <section className="card warm aside-note">
              <span className="eyebrow">{d.inclusive}</span>
              <h2>{d.rule}</h2>
              <p>{d.accessCopy}</p>
              <span className="type-sample" aria-hidden="true">
                Aa<span>↗</span>
              </span>
            </section>
          </aside>
        </div>
      </main>
      <footer>
        <span>{d.footer}</span>
        <span>28 / 48 · NEXT.JS + TAILWIND + INTL</span>
        <span>{d.demo}</span>
      </footer>
    </div>
  );
}
