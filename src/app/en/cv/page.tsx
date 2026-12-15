import type { Metadata } from "next";
import CvPage from "@/components/CvPage";
import { getDict, type Locale } from "@/data/i18n";

const locale: Locale = "en";
const dict = getDict(locale);

export const metadata: Metadata = {
  title: dict.cv.cvTitle,
  description: dict.cv.cvDescription,
};

export default function Page() {
  return <CvPage dict={dict} locale={locale} />;
}
