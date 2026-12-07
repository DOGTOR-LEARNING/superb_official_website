import { resolveLocale } from "@/lib/locale";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/Hero";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { SolutionsPreview } from "@/components/sections/home/SolutionsPreview";
import {
  EnterpriseCta,
  Flagships,
  HomeFaq,
  ProcessSteps,
  Recognition,
  SecurityTrust,
  ServicesOverview,
  TrustBar,
} from "@/components/sections/home/Enterprise";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    locale: locale as Locale,
    path: "/",
    title: t("defaultTitle"),
    description: t("defaultDescription"),
    absoluteTitle: true,
  });
}

/** 首頁：以教育與補教機構決策者為對象（信任 → 兩大產品 → 獲選與肯定 → 服務 → 資安 → 案例 → 流程 → FAQ → CTA） */
export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  return (
    <>
      <Hero />
      <TrustBar locale={locale} />
      <Flagships locale={locale} />
      <Recognition locale={locale} />
      <ServicesOverview locale={locale} />
      <SecurityTrust locale={locale} />
      <SolutionsPreview locale={locale} />
      <SelectedWork locale={locale} />
      <ProcessSteps locale={locale} />
      <HomeFaq locale={locale} />
      <EnterpriseCta locale={locale} />
    </>
  );
}
