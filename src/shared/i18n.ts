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
  circle: "THE STRENGTH OF TOGETHER",
  circleTitle: ["Different voices.", "One shared future."],
  circleCopy:
    "English, Kinyarwanda or French. The same information and the same place in the circle.",
  inclusive: "Built to include.",
  rule: "Long words deserve room, too.",
  activity: "YOUR RECENT MOVEMENTS",
  activityTitle: "A clear record. In familiar words.",
  contribution: "Savings contribution",
  payout: "Member payout",
  confirmed: "Confirmed",
  pending: "Awaiting review",
  date: "Date",
  amount: "Amount",
  action: "MAKE ROOM FOR TOMORROW",
  actionTitle: "Small steps. Shared possibilities.",
  monthly: "Monthly contribution plan",
  chooseAmount: "Choose an amount in Rwandan francs",
  save: "Save my local plan",
  saved: "Your local plan is saved.",
  savedDetail:
    "No contribution was sent. This preference stays in this browser only.",
  notice: "Illustrative records. Planning does not move money.",
  language: "Choose your language",
  localeNote:
    "Dates and money follow the selected language, not your browser default.",
  demo: "LOCAL DEMONSTRATION · NO MONEY MOVES",
  footer: "Inclusive by intention. Clear by design.",
  accessTitle: "A little more room for everyone.",
  accessCopy:
    "Keyboard access, fluid type and generous wrapping are part of the design—not an alternative version.",
  accessPoints: [
    "Every language has its own shareable URL.",
    "Headings wrap naturally on a 360px screen.",
    "Locale changes preserve the current section.",
  ],
  settingsTitle: "Words, numbers and belonging.",
  settingsCopy:
    "Select a language to see the same interface with translated labels and locale-aware formatting.",
  numberExample: "Currency example",
  dateExample: "Date example",
  close: "Back to overview",
  receipt: "Local plan / no payment receipt",
};
const rw: Dictionary = {
  skip: "Jya ku bikubiyemo by’ingenzi",
  brand: "twese / hamwe",
  tagline: "Buri jwi rifite umwanya",
  nav: ["Incamake", "Ibikorwa", "Uburyo bworoshye bwo gukoresha"],
  eyebrow: "KWIZIGAMIRA HAMWE / URURIMI RUFUNGURA AMAHIRWE",
  title: ["Ejo hawe.", "Mu magambo yawe."],
  intro:
    "Umwanya wo kwizigamira hamwe uvuga ururimi rwawe. Imibare isobanutse, amagambo umenyereye, n’umwanya wa buri wese.",
  status: "INDIMI ESHATU. AMAHIRWE ANGANA.",
  welcome: "Murakaza neza, Aline.",
  summary: "INCAMAKE Y’UBWIZIGAME BWAWE",
  balance: "UBWIZIGAME BWEMEJWE",
  balanceHint: "Imisanzu yemejwe n’undi muntu ni yo ibarwa gusa.",
  goal: "INTEGO Y’UBWIZIGAME BWAWE",
  goalHint: "Intego y’icyitegererezo, si isezerano ry’inyungu.",
  next: "INAMA Y’IKIMINA ITAHA",
  nextHint: "Icyumba cy’umuryango Umurava · Kigali",
  circle: "IMBARAGA ZO GUKORERA HAMWE",
  circleTitle: ["Amajwi atandukanye.", "Ejo hazaza dusangiye."],
  circleCopy:
    "Icyongereza, Ikinyarwanda cyangwa Igifaransa. Amakuru amwe n’umwanya ungana mu kimina.",
  inclusive: "Byubakiwe buri wese.",
  rule: "N’amagambo maremare akeneye umwanya.",
  activity: "IBIKORWA BYAWE BIHERUKA",
  activityTitle: "Inyandiko isobanutse. Mu magambo umenyereye.",
  contribution: "Umusanzu w’ubwizigame",
  payout: "Amafaranga yahawe umunyamuryango",
  confirmed: "Byemejwe",
  pending: "Bitegereje kugenzurwa",
  date: "Itariki",
  amount: "Amafaranga",
  action: "TEGANYA UMUNSI W’EJO",
  actionTitle: "Intambwe nto. Amahirwe dusangiye.",
  monthly: "Gahunda y’umusanzu wa buri kwezi",
  chooseAmount: "Hitamo amafaranga mu mafaranga y’u Rwanda",
  save: "Bika gahunda muri iyi mushakisha",
  saved: "Gahunda yawe yabitswe hano gusa.",
