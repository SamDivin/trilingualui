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
  savedDetail:
    "Nta musanzu woherejwe. Aya mahitamo abikwa muri iyi mushakisha gusa.",
  notice: "Amakuru y’icyitegererezo. Guteganya ntibyohereza amafaranga.",
  language: "Hitamo ururimi rwawe",
  localeNote:
    "Amatariki n’amafaranga bikurikiza ururimi wahisemo, si urw’umushakisha.",
  demo: "ICYITEGEREREZO CYO HANO GUSA · NTA MAFARANGA YOHEREZWA",
  footer: "Kudaheza twabigambiriye. Gusobanuka twarabiteguye.",
  accessTitle: "Umwanya uhagije kuri buri wese.",
  accessCopy:
    "Gukoresha mwandikisho, inyuguti zihindura ingano n’amagambo atavunika ni igice cy’imiterere, si ubundi buryo bwo kuyikoresha.",
  accessPoints: [
    "Buri rurimi rufite aderesi yihariye ushobora gusangiza abandi.",
    "Imitwe y’amagambo yisanzura kuri ecran ya pigiseli 360.",
    "Guhindura ururimi bigumana igice urimo kureba.",
  ],
  settingsTitle: "Amagambo, imibare no kwisanga.",
  settingsCopy:
    "Hitamo ururimi urebe amakuru amwe, ibisobanuro byahinduwe n’imiterere y’imibare ijyanye n’ururimi.",
  numberExample: "Urugero rw’amafaranga",
  dateExample: "Urugero rw’itariki",
  close: "Subira ku ncamake",
  receipt: "Gahunda yo hano / si inyemezabwishyu",
};
const fr: Dictionary = {
  skip: "Aller au contenu principal",
  brand: "twese / ensemble",
  tagline: "Une place pour chaque voix",
  nav: ["Vue d’ensemble", "Activité", "Accessibilité"],
  eyebrow: "ÉPARGNE COMMUNAUTAIRE / LA LANGUE OUVRE DES PORTES",
  title: ["Votre avenir.", "Avec vos propres mots."],
  intro:
    "Un espace financier partagé qui parle votre langue. Des chiffres clairs, des mots familiers et une place pour chacun.",
  status: "TROIS LANGUES. LES MÊMES POSSIBILITÉS.",
  welcome: "Bon retour, Aline.",
  summary: "VOTRE ÉPARGNE EN UN COUP D’ŒIL",
  balance: "ÉPARGNE CONFIRMÉE",
  balanceHint:
    "Seules les contributions confirmées indépendamment sont comptées.",
  goal: "VOTRE OBJECTIF D’ÉPARGNE",
  goalHint: "Un objectif illustratif, pas une prévision.",
  next: "PROCHAINE RÉUNION DU GROUPE",
  nextHint: "Salle communautaire Umurava · Kigali",
  circle: "LA FORCE D’ÊTRE ENSEMBLE",
  circleTitle: ["Des voix différentes.", "Un avenir partagé."],
  circleCopy:
    "Anglais, kinyarwanda ou français. Les mêmes informations et la même place dans le groupe.",
  inclusive: "Conçu pour inclure.",
  rule: "Les mots longs méritent aussi de la place.",
  activity: "VOS DERNIERS MOUVEMENTS",
  activityTitle: "Un historique clair. Des mots familiers.",
  contribution: "Contribution d’épargne",
  payout: "Versement au membre",
  confirmed: "Confirmé",
  pending: "En attente de vérification",
  date: "Date",
  amount: "Montant",
  action: "FAIRE UNE PLACE À DEMAIN",
  actionTitle: "De petits pas. Des possibilités partagées.",
  monthly: "Plan de contribution mensuelle",
  chooseAmount: "Choisissez un montant en francs rwandais",
  save: "Enregistrer mon plan local",
  saved: "Votre plan local est enregistré.",
  savedDetail:
    "Aucune contribution n’a été envoyée. Cette préférence reste uniquement dans ce navigateur.",
  notice: "Données illustratives. Planifier ne déplace pas d’argent.",
  language: "Choisissez votre langue",
  localeNote:
    "Les dates et les montants suivent la langue choisie, pas celle du navigateur.",
  demo: "DÉMONSTRATION LOCALE · AUCUN TRANSFERT D’ARGENT",
  footer: "L’inclusion par intention. La clarté par conception.",
  accessTitle: "Un peu plus de place pour chacun.",
  accessCopy:
    "L’accès au clavier, une typographie fluide et des retours à la ligne généreux font partie de la conception, sans version séparée.",
  accessPoints: [
    "Chaque langue dispose d’une adresse partageable.",
    "Les titres s’adaptent naturellement à un écran de 360 pixels.",
    "Changer de langue conserve la section affichée.",
  ],
  settingsTitle: "Les mots, les chiffres et l’appartenance.",
  settingsCopy:
    "Choisissez une langue pour retrouver la même interface, les libellés traduits et un formatage adapté.",
  numberExample: "Exemple de montant",
  dateExample: "Exemple de date",
  close: "Retour à la vue d’ensemble",
  receipt: "Plan local / pas un reçu de paiement",
};
export const dictionaries: Record<Locale, Dictionary> = { en, rw, fr };
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
export function currency(value: bigint | number, locale: Locale) {
  if (locale === "rw")
    return (
      (value < 0 ? "−" : "") +
      "RF\u00a0" +
      new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(
        value < 0 ? -value : value,
      )
    );
  return new Intl.NumberFormat(intlLocales[locale], {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(value);
}
export function date(value: string, locale: Locale) {
  if (locale === "rw") {
    const parts = new Intl.DateTimeFormat("en-GB", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      timeZone: "Africa/Kigali",
    }).formatToParts(new Date(value));
    const get = (type: string) => parts.find((p) => p.type === type)!.value;
    return (
      get("year") +
      " " +
      [
        "Mutarama",
        "Gashyantare",
        "Werurwe",
        "Mata",
        "Gicurasi",
        "Kamena",
        "Nyakanga",
        "Kanama",
        "Nzeri",
        "Ukwakira",
        "Ugushyingo",
        "Ukuboza",
      ][Number(get("month")) - 1] +
      " " +
      Number(get("day"))
    );
  }
  return new Intl.DateTimeFormat(intlLocales[locale], {
    dateStyle: "long",
    timeZone: "Africa/Kigali",
  }).format(new Date(value));
}
export const records = [
  {
    id: "r1",
    kind: "contribution",
    status: "confirmed",
    amount: 25000,
    date: "2024-04-08T10:00:00Z",
  },
  {
    id: "r2",
    kind: "contribution",
    status: "confirmed",
    amount: 20000,
    date: "2024-04-01T10:00:00Z",
  },
  {
    id: "r3",
    kind: "payout",
    status: "pending",
    amount: 10000,
    date: "2024-03-25T10:00:00Z",
  },
] as const;
