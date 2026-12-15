import type { Metadata } from "next";
import Home from "@/components/Home";
import { getDict, type Locale } from "@/data/i18n";

const locale: Locale = "fr";
const dict = getDict(locale);

export const metadata: Metadata = {
  title: dict.meta.title,
  description: dict.meta.description,
};

export default function Page() {
  return <Home dict={dict} locale={locale} />;
}
