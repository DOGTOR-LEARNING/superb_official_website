import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { team } from "@/content/team";
import { recognitions, services } from "@/content/b2b";
import { absoluteUrl, siteConfig } from "./site-config";

const ogLocale: Record<Locale, string> = { "zh-TW": "zh_TW", en: "en_US" };

export function localizedPath(locale: Locale, path = "") {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** 每頁獨立 Title、Description、Canonical、hreflang 與 Open Graph（spec §13.6） */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  absoluteTitle = false,
  noIndex = false,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
  noIndex?: boolean;
}): Metadata {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(localizedPath(l, path));
  languages["x-default"] = absoluteUrl(localizedPath(routing.defaultLocale, path));

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: absoluteUrl(localizedPath(locale, path)),
      languages,
    },
    openGraph: {
      type,
      title,
      description,
      url: absoluteUrl(localizedPath(locale, path)),
      siteName: locale === "en" ? siteConfig.companyName.en : `SuperB ${siteConfig.companyName.zh}`,
      locale: ogLocale[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: absoluteUrl(`/${locale}/opengraph-image`), width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(`/${locale}/opengraph-image`)] },
    robots: noIndex ? { index: false, follow: true } : undefined,
  };
}

/* ─── Structured data ─── */

/** 實體描述：讓搜尋引擎與 AI 一致地理解「SuperB 是誰」（GEO） */
export const organizationDescription: Record<Locale, string> = {
  "zh-TW":
    "超棒軟體科技有限公司（SuperB Software Technology Co., Ltd.）是位於臺北、專注教育與補教產業的 AI 科技公司。兩大旗艦產品為國高中生 AI 學習 App「DOGTOR 逗課」（App Store 與 Google Play 教育類雙榜第一、超過 25,000 名學生使用），以及補習班 LINE 招生與教務平台「精湛教育平台」；已完成 CSA STAR 資安評估，並提供教育軟體客製開發、企業 AI 導入與補習班招生廣告投放。",
  en: "SuperB Software Technology Co., Ltd. (超棒軟體科技有限公司) is a Taipei-based AI company focused on education and tutoring. Its two flagship products are DOGTOR, an AI learning app for secondary school students (#1 in Education on the App Store and Google Play, 25,000+ students), and 精湛教育平台 (Superb Education Platform), a LINE enrollment and admin platform for tutoring schools. It has completed the CSA STAR security assessment and also offers custom education software, enterprise AI adoption and tutoring school ad campaigns.",
};

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.companyName.zh,
    legalName: siteConfig.companyName.zh,
    alternateName: [siteConfig.companyName.enLegal, siteConfig.companyName.en, siteConfig.brandName, "超棒軟體"],
    description: organizationDescription[locale],
    url: absoluteUrl(localizedPath(locale)),
    logo: absoluteUrl("/brand/superb-logo.svg"),
    image: absoluteUrl("/brand/superb-lockup.svg"),
    email: siteConfig.contactEmail.value,
    telephone: "+886-963-779-263",
    taxID: siteConfig.registration.value.taxId,
    vatID: siteConfig.registration.value.taxId,
    address: {
      "@type": "PostalAddress",
      streetAddress: "金山北路 1 號 5 樓之 6",
      addressLocality: "中正區",
      addressRegion: "臺北市",
      addressCountry: "TW",
    },
    areaServed: { "@type": "Country", name: "Taiwan" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "partnerships",
      email: siteConfig.contactEmail.value,
      availableLanguage: ["zh-TW", "en"],
    },
    knowsAbout: [
      "Education technology",
      "AI-assisted learning",
      "Learning analytics",
      "Human-computer interaction",
      "Mobile app development",
      "Tutoring school management software",
      "AI customer service on LINE",
      "Enterprise AI adoption",
      "教育科技",
      "AI 學習",
      "補習班管理系統",
      "補習班招生",
      "補習班 LINE 官方帳號",
      "企業 AI 導入",
      "人機互動",
    ],
    brand: [
      { "@type": "Brand", name: "DOGTOR 逗課", url: siteConfig.dogtorUrl.value },
      { "@type": "Brand", name: "精湛教育平台", url: absoluteUrl(localizedPath(locale, "/products/education-platform")) },
    ],
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title[locale],
        description: s.summary[locale],
        url: absoluteUrl(localizedPath(locale, s.href)),
      },
    })),
    founder: team.map((m) => ({ "@id": absoluteUrl(`/#person-${m.slug}`) })),
    member: [
      {
        "@type": "Organization",
        name: "精湛教育 Superb Education",
        description: locale === "en" ? "Tutoring school partner" : "合作補教機構",
      },
    ],
    award: recognitions.filter((r) => r.key !== "podcast").map((r) => `${r.title[locale]}（${r.org[locale]}${r.year ? `，${r.year}` : ""}）`),
    hasCertification: [
      { "@type": "Certification", name: "CSA STAR CAIQ Level 1 (Self-Assessment)", issuedBy: { "@type": "Organization", name: "Cloud Security Alliance", url: "https://cloudsecurityalliance.org" } },
      { "@type": "Certification", name: "CSA STAR AICM Level 1 (Self-Assessment)", issuedBy: { "@type": "Organization", name: "Cloud Security Alliance", url: "https://cloudsecurityalliance.org" } },
    ],
    sameAs: siteConfig.socialLinks.map((s) => s.href),
  };
}

/** 團隊成員（Person） */
export function teamJsonLd(locale: Locale) {
  return team
    .filter((m) => m.consent)
    .map((m) => ({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": absoluteUrl(`/#person-${m.slug}`),
      name: m.name,
      alternateName: m.nameZh,
      jobTitle: m.role[locale],
      image: m.photo ? absoluteUrl(m.photo.src) : undefined,
      worksFor: { "@id": absoluteUrl("/#organization") },
      sameAs: m.links?.map((l) => l.href),
    }));
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/** 列表頁（作品、文章）：CollectionPage + ItemList */
export function collectionJsonLd({
  locale,
  path,
  name,
  description,
  items,
}: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(localizedPath(locale, path)),
    inLanguage: locale,
    isPartOf: { "@id": absoluteUrl("/#website") },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absoluteUrl(localizedPath(locale, item.path)),
      })),
    },
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: locale === "en" ? siteConfig.companyName.en : siteConfig.companyName.zh,
    url: absoluteUrl(localizedPath(locale)),
    inLanguage: locale,
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
