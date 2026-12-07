import type { Metadata } from "next";
import { Check } from "lucide-react";
import { resolveLocale } from "@/lib/locale";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, faqJsonLd, localizedPath } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { services, type ServiceKey } from "@/content/b2b";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { SectionEyebrow } from "@/components/brand/SectionEyebrow";
import { Container, Section } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardBase } from "@/components/ui/Cards";
import { EnterpriseCta, ProcessSteps } from "@/components/sections/home/Enterprise";

const meta = {
  "zh-TW": {
    title: "服務｜教育軟體客製開發、企業 AI 導入、補習班招生廣告投放",
    description: "SuperB 超棒軟體科技為補習班、學校與企業提供三項服務：教育軟體客製開發（家長聯絡、AI 批改、題庫、排課學費系統）、企業 AI 導入（知識庫、AI 客服、文件自動化），以及以報名數計算成效的補習班招生廣告投放。",
  },
  en: {
    title: "Services | Custom education software, enterprise AI adoption, tutoring school ads",
    description: "SuperB Software offers three services for tutoring schools, schools and companies: custom education software, enterprise AI adoption (knowledge bases, AI service desks, document automation) and tutoring school ad campaigns measured by enrollments.",
  },
};

const detail: Record<Locale, Record<ServiceKey, { eyebrow: string; problem: string; approach: string[]; examples: string[]; link?: { href: string; label: string } }>> = {
  "zh-TW": {
    custom: {
      eyebrow: "CUSTOM DEVELOPMENT",
      problem: "現成系統總差一點：流程對不上、資料散在 LINE 群組和試算表、老師要重複登記。我們從你的教學與行政流程出發，做出真正貼合的工具。",
      approach: ["先訪談櫃檯、老師與主任，畫出現有流程", "優先做最省時間的一塊，快速上線驗證", "App、網頁後台與 LINE 介面都能開發，並可串接既有系統", "上線後持續維運與功能迭代"],
      examples: ["AI 家長聯絡與學習報告", "AI 智慧批改", "AI 出題與智慧題庫", "作業發派與繳交 App", "排課與補課系統", "學費收繳與帳務", "品牌學習 App 與線上教學平台"],
      link: { href: "/solutions", label: "看 12 種教育解決方案" },
    },
    "ai-adoption": {
      eyebrow: "ENTERPRISE AI ADOPTION",
      problem: "買了 AI 工具卻沒人用、不知道從哪裡開始、擔心資料外流。我們用打造 DOGTOR 與精湛教育平台的實戰經驗，帶你把 AI 用在真正有效益的地方。",
      approach: ["盤點流程，找出重複、耗時、規則清楚的環節", "依效益與風險排出導入順序", "建置知識庫問答、AI 客服或內部助理，AI 只依核准資料回答", "設計資料權限、個資遮蔽與人工確認機制", "人員教育訓練與上線後調整"],
      examples: ["內部文件與 SOP 知識庫問答", "LINE／網站 AI 客服", "表單、報告與公告的 AI 草稿", "會議與客服紀錄整理", "資料去識別化後再交給 AI"],
    },
    ads: {
      eyebrow: "ENROLLMENT ADS",
      problem: "每月花了廣告費，卻只知道總共報名幾個人，不知道哪一筆預算有效。我們把廣告和招生流程接在一起，讓每一筆錢都算得清楚。",
      approach: ["依招生檔期、年級與科目規劃廣告與受眾", "製作廣告素材與招生著陸頁", "每個廣告、傳單產生專屬連結與 QR Code", "搭配精湛教育平台追蹤問班、試聽與報名", "以報名數與每筆報名取得成本調整預算"],
      examples: ["Meta（Facebook、Instagram）招生廣告", "Google 搜尋與在地關鍵字", "寒暑假與開學檔期活動", "試聽班招生傳單與 QR Code", "加入 LINE 後依來源送出不同歡迎訊息"],
      link: { href: "/products/education-platform", label: "了解招生來源追溯" },
    },
  },
  en: {
    custom: {
      eyebrow: "CUSTOM DEVELOPMENT",
      problem: "Off-the-shelf systems never quite fit: workflows don't match, data lives in chat groups and spreadsheets, and teachers re-enter the same things. We start from how you teach and operate.",
      approach: ["Interview front desk, teachers and directors to map today's workflow", "Ship the biggest time-saver first and validate quickly", "Build apps, web dashboards and LINE interfaces, integrated with existing systems", "Ongoing support and iteration after launch"],
      examples: ["AI parent updates and reports", "AI-assisted grading", "AI question banks", "Homework apps", "Scheduling and make-up systems", "Tuition and billing", "Branded learning apps and LMS"],
      link: { href: "/solutions", label: "See 12 education solutions" },
    },
    "ai-adoption": {
      eyebrow: "ENTERPRISE AI ADOPTION",
      problem: "AI tools nobody uses, no idea where to start, worries about data leaks. We bring the experience of building DOGTOR and 精湛教育平台 to put AI where it pays off.",
      approach: ["Map workflows to find repetitive, time-consuming, rule-based steps", "Prioritize by value and risk", "Build knowledge-base Q&A, AI service desks or internal assistants that answer only from approved data", "Design access control, data masking and human approval", "Train staff and tune after launch"],
      examples: ["Q&A over internal documents and SOPs", "AI customer service on LINE or your website", "AI drafts for forms, reports and announcements", "Meeting and support log summaries", "De-identifying data before it reaches AI"],
    },
    ads: {
      eyebrow: "ENROLLMENT ADS",
      problem: "You spend on ads every month but only know the total number of enrollments, not which budget worked. We connect ads to your enrollment flow so every dollar is accounted for.",
      approach: ["Plan campaigns and audiences by season, grade and subject", "Create ad creative and enrollment landing pages", "Give every ad and flyer its own link and QR code", "Track enquiries, trials and enrollments with 精湛教育平台", "Adjust budget by enrollments and cost per enrollment"],
      examples: ["Meta (Facebook, Instagram) enrollment ads", "Google Search and local keywords", "Seasonal campaigns", "Trial-class flyers with QR codes", "Source-specific welcome messages on LINE"],
      link: { href: "/products/education-platform", label: "See lead source tracking" },
    },
  },
};

const labels = {
  "zh-TW": { eyebrow: "SERVICES", h1a: "教育機構的 AI 與軟體服務，", h1b: "從客製開發到招生成效", intro: "除了 DOGTOR 逗課與精湛教育平台兩項自有產品，我們也為補習班、學校與企業提供客製開發、AI 導入與招生廣告投放。", cta: "預約免費諮詢", cta2: "看三項服務", problem: "常見問題", approach: "我們怎麼做", examples: "可以做什麼", nav: "服務", faqTitle: "服務常見問題" },
  en: { eyebrow: "SERVICES", h1a: "AI and software services for education, ", h1b: "from custom builds to enrollment results", intro: "Alongside our own products, DOGTOR and 精湛教育平台, we offer custom development, AI adoption and enrollment ad campaigns for tutoring schools, schools and companies.", cta: "Book a free consultation", cta2: "See the three services", problem: "The problem", approach: "How we work", examples: "What we can build", nav: "Services", faqTitle: "Service FAQ" },
};

const faq = {
  "zh-TW": [
    { id: "cost", q: "客製開發大概多少錢？", a: "依功能範圍、平台（App、網頁或 LINE）與是否串接既有系統而定。我們會先免費了解需求，再提供範圍、時程與報價；也可以先從精湛教育平台的現成模組開始，降低成本。" },
    { id: "small", q: "我們規模很小，也適合導入 AI 嗎？", a: "適合。小型機構往往更需要省下人力，我們會從最花時間、規則最清楚的環節開始，例如家長常見問題的 AI 回覆，再依效果逐步擴充。" },
    { id: "data", q: "導入 AI 會不會讓學生或客戶資料外流？", a: "我們會先規劃資料權限與去識別化：交給 AI 前把姓名、電話換成代號，AI 只依核准資料回答，重要訊息由人員確認才送出。我們已完成 CSA STAR CAIQ 與 AICM Level 1 資安評估。" },
    { id: "ads-platform", q: "廣告投放一定要搭配精湛教育平台嗎？", a: "不一定，但搭配後可以追蹤到每個廣告帶來的問班、試聽與報名，算出每筆報名的取得成本，讓預算調整更有依據。" },
  ],
  en: [
    { id: "cost", q: "How much does custom development cost?", a: "It depends on scope, platform (app, web or LINE) and integrations. We learn your needs first for free, then propose scope, timeline and a quote. You can also start with ready-made 精湛教育平台 modules to keep costs down." },
    { id: "small", q: "Are we too small to adopt AI?", a: "No. Small teams often benefit most. We start with the most time-consuming, rule-based task, such as AI answers to common parent questions, and expand based on results." },
    { id: "data", q: "Will AI expose student or customer data?", a: "We plan access control and de-identification first: names and phone numbers are tokenized before reaching AI, AI answers only from approved data, and important messages need human approval. We have completed the CSA STAR CAIQ and AICM Level 1 assessments." },
    { id: "ads-platform", q: "Do ads require 精湛教育平台?", a: "No, but with it you can track the enquiries, trials and enrollments each ad brings and calculate cost per enrollment." },
  ],
};

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata({ locale, path: "/services", title: meta[locale].title, description: meta[locale].description });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const locale = await resolveLocale(params);
  const l = labels[locale];
  const d = detail[locale];
  const pageUrl = absoluteUrl(localizedPath(locale, "/services"));

  return (
    <>
      <JsonLd
        data={services.map((s) => ({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${pageUrl}#${s.key}`,
          name: s.title[locale],
          description: s.summary[locale],
          url: `${pageUrl}#${s.key}`,
          provider: { "@id": absoluteUrl("/#organization") },
          areaServed: { "@type": "Country", name: "Taiwan" },
          audience: { "@type": "Audience", audienceType: s.forWho[locale] },
          serviceOutput: s.deliverables[locale].join("、"),
        }))}
      />
      <JsonLd data={faqJsonLd(faq[locale])} />

      <section aria-labelledby="services-title" className="relative overflow-hidden border-b border-line bg-gradient-to-br from-white via-page to-soft-blue pt-12 pb-14 md:pt-20 md:pb-20">
        <BrandPattern className="-top-36 -right-36 size-[560px] opacity-50" />
        <Container className="relative">
          <Breadcrumb locale={locale} items={[{ name: l.nav, href: "/services" }]} />
          <SectionEyebrow>{l.eyebrow}</SectionEyebrow>
          <h1 id="services-title" className="text-h1 mt-5 max-w-4xl">
            {l.h1a}
            <span className="text-brand">{l.h1b}</span>
          </h1>
          <p className="text-body-lg mt-6 max-w-2xl text-muted">{l.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="/contact">{l.cta}</PrimaryButton>
            <SecondaryButton href="#custom" arrow={false}>{l.cta2}</SecondaryButton>
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {services.map((s) => (
              <li key={s.key}>
                <a href={`#${s.key}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 font-medium text-navy hover:border-brand/40 hover:text-brand">
                  {s.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {services.map((s, i) => {
        const x = d[s.key];
        return (
          <Section key={s.key} id={s.key} tone={i % 2 ? "surface" : "page"} labelledBy={`${s.key}-title`} className="scroll-mt-20">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <SectionHeading id={`${s.key}-title`} eyebrow={x.eyebrow} title={s.title[locale]} supporting={s.summary[locale]} />
                <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-soft-gold/60 p-6">
                  <p className="font-semibold text-navy">{l.problem}</p>
                  <p className="mt-2 text-navy/80">{x.problem}</p>
                </div>
                {x.link ? (
                  <div className="mt-6">
                    <SecondaryButton href={x.link.href}>{x.link.label}</SecondaryButton>
                  </div>
                ) : null}
              </div>
              <div className="grid gap-5">
                <div className={`${cardBase} p-7`}>
                  <h3 className="font-semibold">{l.approach}</h3>
                  <ol className="mt-4 space-y-3">
                    {x.approach.map((a, n) => (
                      <li key={a} className="flex gap-3">
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-soft-blue text-[0.8125rem] font-semibold text-brand">{n + 1}</span>
                        <span className="pt-0.5 text-navy/85">{a}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className={`${cardBase} p-7`}>
                  <h3 className="font-semibold">{l.examples}</h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {x.examples.map((e) => (
                      <li key={e} className="flex gap-2 text-navy/85">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      <ProcessSteps locale={locale} />

      <Section labelledBy="services-faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading id="services-faq-title" eyebrow="FAQ" title={l.faqTitle} />
          <FaqList items={faq[locale]} />
        </div>
      </Section>

      <EnterpriseCta locale={locale} />
    </>
  );
}
