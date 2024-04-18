export const locales = ["en", "rw", "fr"] as const;
export type Locale = (typeof locales)[number];
export const languageNames: Record<Locale, string> = {
  en: "English",
  rw: "Ikinyarwanda",
  fr: "Français",
};
export const intlLocales: Record<Locale, string> = {
  en: "en-RW",
  rw: "rw-RW",
  fr: "fr-RW",
};
export interface Dictionary {
  skip: string;
  brand: string;
  tagline: string;
  nav: readonly [string, string, string];
  eyebrow: string;
  title: readonly [string, string];
  intro: string;
  status: string;
  welcome: string;
  summary: string;
  balance: string;
  balanceHint: string;
  goal: string;
  goalHint: string;
  next: string;
  nextHint: string;
  circle: string;
  circleTitle: readonly [string, string];
  circleCopy: string;
  inclusive: string;
  rule: string;
  activity: string;
  activityTitle: string;
  contribution: string;
  payout: string;
  confirmed: string;
  pending: string;
  date: string;
  amount: string;
  action: string;
  actionTitle: string;
  monthly: string;
  chooseAmount: string;
  save: string;
  saved: string;
  savedDetail: string;
  notice: string;
  language: string;
  localeNote: string;
  demo: string;
  footer: string;
  accessTitle: string;
  accessCopy: string;
  accessPoints: readonly [string, string, string];
  settingsTitle: string;
  settingsCopy: string;
  numberExample: string;
  dateExample: string;
  close: string;
  receipt: string;
}
const en: Dictionary = {
  skip: "Skip to main content",
  brand: "twese / together",
  tagline: "A place for every voice",
  nav: ["Overview", "Activity", "Accessibility"],
  eyebrow: "COMMUNITY SAVINGS / LANGUAGE SHOULD OPEN DOORS",
  title: ["Your future.", "In your own words."],
  intro:
    "A shared financial space that speaks your language. Clear numbers, familiar words, and room for everyone.",
  status: "THREE LANGUAGES. THE SAME OPPORTUNITY.",
  welcome: "Welcome back, Aline.",
  summary: "YOUR SAVINGS AT A GLANCE",
  balance: "CONFIRMED SAVINGS",
  balanceHint: "Only independently confirmed contributions count.",
  goal: "YOUR SAVINGS GOAL",
  goalHint: "An illustrative goal, not a forecast.",
  next: "NEXT CIRCLE MEETING",
  nextHint: "Umurava community room · Kigali",
