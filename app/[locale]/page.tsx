import { notFound } from "next/navigation";
import { locales, isLocale } from "../../src/shared/i18n";
import Workspace from "./workspace";
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Workspace locale={locale} />;
}
