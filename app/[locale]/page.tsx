import { notFound } from "next/navigation";
import { locales, isLocale } from "../../src/shared/i18n";
import Workspace from "./workspace";
export function generateStaticParams() {
