import type { Metadata } from "next";
import Image from "next/image";
import { Check, MessageCircle, Smartphone, ShieldCheck } from "lucide-react";
import { resolveLocale } from "@/lib/locale";
import { buildMetadata, faqJsonLd, localizedPath } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-config";
import { flagships, homeFaq, platformModules, platformOutcomes, platformShots } from "@/content/b2b";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { SectionEyebrow } from "@/components/brand/SectionEyebrow";
import { Container, Section } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardBase } from "@/components/ui/Cards";
import { EnterpriseCta, ProcessSteps, SecurityTrust } from "@/components/sections/home/Enterprise";

const PATH = "/products/education-platform";

const t = {
  "zh-TW": {
    metaTitle: "精湛教育平台｜補習班 LINE AI 客服、招生 CRM 與教務管理系統",
    metaDescription: "精湛教育平台把補習班的 LINE 官方帳號變成 24 小時招生櫃台：AI 依核准資料回答家長問班，搭配招生來源追溯、招生 CRM、試聽預約、點名請假、AI 學習報告與續班提醒。已完成 CSA STAR 資安評估，協助從政龍等系統轉移資料。",
    nav: "精湛教育平台",
    eyebrow: "精湛教育平台・補習班 LINE 招生與教務",
    sub: "家長半夜傳來的問班，AI 依你核准的班級與學費資料秒回；需要判斷的，立刻交給人員接手。從試聽、報名到點名、續班，全在同一個後台。",
    chips: ["沿用現有 LINE 官方帳號", "家長、老師都不用裝 App", "AI 只用你核准的資料回答"],
    cta: "預約展示",
    cta2: "看模組總覽",
    badge: "SuperB 已完成 CSA STAR 資安評估・CAIQ Level 1・AICM Level 1",
    outcomesEyebrow: "OUTCOMES",
    outcomesTitle: <>導入後的<span className="text-brand">六個改變</span></>,
    shotsEyebrow: "REAL SCREENS",
    shotsTitle: "實際後台畫面",
    shotsNote: "畫面中的補習班名稱、人名與數字均為示意。",
    modulesEyebrow: "MODULES",
    modulesTitle: <>從基本模組開始，<span className="text-brand">需要什麼再加什麼</span></>,
    modulesBody: "AI 客服是每家補習班都包含的基本模組；其他 12 個附加模組可依需要逐步加購，部分模組需搭配學生檔案等模組使用。",
    base: "基本模組",
    addon: "附加模組",
    pricingEyebrow: "PRICING",
    pricingTitle: "方案與費用",
    pricingBody: "依分校數與開通的模組報價。",
    pricing: [
      { title: "導入服務（一次性）", items: ["LINE 官方帳號開通與設定", "舊系統資料轉移（政龍等現有系統、Excel）", "班級與學費資料建置", "人員教育訓練"] },
      { title: "平台月費", items: ["基本模組＋開通的附加模組，依分校數計算", "後台帳號不限人數", "AI 使用費已包含", "功能持續更新，不另外收費"] },
      { title: "LINE 訊息費用（直接支付給 LINE）", items: ["回覆家長提問的訊息不計費", "到班通知、提醒等主動訊息依 LINE 方案計算", "平台清楚列出用量與預估費用"] },
    ],
    faqTitle: "精湛教育平台常見問題",
    faq: [
      { id: "line", q: "需要換掉現在的 LINE 官方帳號嗎？", a: "不用。平台直接接上你現有的官方帳號，家長不需要重新加好友。如果帳號已經接了其他機器人，我們會協助搬移或一起運作。" },
      { id: "app", q: "家長、學生、老師需要下載 App 嗎？", a: "不需要。家長與學生在 LINE 裡完成所有操作；老師用手機打開 LINE 裡的頁面就能點名與回饋；補習班人員使用網頁後台。" },
      { id: "wrong", q: "AI 回答錯怎麼辦？", a: "AI 只依你核准的課程資料與方案資料回答，價格、優惠、名額都只能引用你設定的內容。查不到依據、或涉及退費與孩子個別狀況的問題，一律交給人員。跟進訊息、試聽回饋、月報都由人員確認後才送出。" },
      { id: "time", q: "導入需要多久？我們要花多少人力？", a: "開通、舊系統資料轉移與教育訓練由我們協助完成，你的人員主要負責確認班級與學費資料。實際時程依分校數與資料準備情況而定，我們會在展示時一起規劃。" },
      { id: "all", q: "一定要全部功能都買嗎？", a: "不用。AI 客服是基本模組，其他都是附加模組，可依需要逐步加入。" },
      { id: "fee", q: "費用怎麼算？AI 要另外付錢嗎？", a: "依分校數與開通的模組報價，AI 使用費已包含在月費內。LINE 官方帳號的訊息費用由補習班直接支付給 LINE，平台會清楚列出用量。" },
    ],
    maker: "精湛教育平台由超棒軟體科技有限公司開發。",
  },
  en: {
    metaTitle: "精湛教育平台 (Superb Education Platform) | LINE AI customer service & CRM for tutoring schools",
    metaDescription: "精湛教育平台 turns a tutoring school's LINE Official Account into a 24-hour front desk: AI answers parents from approved data, with lead source tracking, an enrollment CRM, trial bookings, attendance, AI learning reports and renewal reminders. CSA STAR security assessment completed.",
    nav: "Education Platform",
    eyebrow: "精湛教育平台 · LINE enrollment & admin for tutoring schools",
    sub: "Late-night parent enquiries get instant answers from the classes and fees you approve; anything that needs judgment goes straight to your staff. Trials, enrollment, attendance and renewals all live in one dashboard.",
    chips: ["Keeps your LINE Official Account", "No app for parents or teachers", "AI answers only from approved data"],
    cta: "Book a demo",
    cta2: "See modules",
    badge: "SuperB has completed the CSA STAR assessment · CAIQ Level 1 · AICM Level 1",
    outcomesEyebrow: "OUTCOMES",
    outcomesTitle: <>Six changes <span className="text-brand">after you adopt it</span></>,
    shotsEyebrow: "REAL SCREENS",
    shotsTitle: "The actual dashboard",
    shotsNote: "School names, people and numbers shown are illustrative.",
    modulesEyebrow: "MODULES",
    modulesTitle: <>Start with the core, <span className="text-brand">add what you need</span></>,
    modulesBody: "AI customer service is the core module for every school; 12 add-on modules can be added over time. Some require student profiles or other modules.",
    base: "Core module",
    addon: "Add-on",
    pricingEyebrow: "PRICING",
    pricingTitle: "Plans & pricing",
    pricingBody: "Quoted by number of branches and modules enabled.",
    pricing: [
      { title: "Onboarding (one-time)", items: ["LINE Official Account setup", "Migration from existing systems and Excel", "Class and fee data setup", "Staff training"] },
      { title: "Monthly platform fee", items: ["Core plus enabled add-ons, priced by branch", "Unlimited staff accounts", "AI usage included", "Ongoing updates at no extra cost"] },
      { title: "LINE messaging (paid to LINE)", items: ["Replies to parent questions are free", "Proactive alerts follow your LINE plan", "Usage and estimates shown clearly"] },
    ],
    faqTitle: "Platform FAQ",
    faq: [
      { id: "line", q: "Do we need a new LINE Official Account?", a: "No. The platform connects to your existing account, so parents don't need to re-add you. If another bot is already connected, we help migrate or run alongside it." },
      { id: "app", q: "Do parents, students or teachers need an app?", a: "No. Parents and students do everything in LINE, teachers use pages opened inside LINE, and staff use the web dashboard." },
      { id: "wrong", q: "What if the AI gets something wrong?", a: "AI answers only from the course and plan data you approve. Questions without a source, or about refunds or a child's situation, go to staff. Follow-ups, trial feedback and monthly reports are approved by staff before sending." },
      { id: "time", q: "How long does onboarding take?", a: "We handle setup, migration and training; your staff mainly confirm class and fee data. Timing depends on branches and data readiness, and we plan it together during the demo." },
      { id: "all", q: "Do we have to buy every module?", a: "No. AI customer service is the core; everything else is an add-on." },
      { id: "fee", q: "How is pricing calculated? Is AI extra?", a: "Quoted by branches and enabled modules, with AI usage included. LINE messaging fees are paid directly to LINE, and the platform shows usage clearly." },
    ],
    maker: "精湛教育平台 is developed by SuperB Software Technology Co., Ltd.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/products/education-platform">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata({ locale, path: PATH, title: t[locale].metaTitle, description: t[locale].metaDescription });
}

export default async function EducationPlatformPage({ params }: PageProps<"/[locale]/products/education-platform">) {
  const locale = await resolveLocale(params);
  const c = t[locale];
  const f = flagships.platform;
  const security = homeFaq.find((q) => q.id === "security")!;
  const migration = homeFaq.find((q) => q.id === "migration")!;
  const faqItems = [...c.faq.slice(0, 3), { id: security.id, q: security.q[locale], a: security.a[locale] }, { id: migration.id, q: migration.q[locale], a: migration.a[locale] }, ...c.faq.slice(3)];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": absoluteUrl(`${PATH}#software`),
          name: "精湛教育平台",
          alternateName: ["Superb Education Platform", "補習班 LINE 招生與教務平台"],
          applicationCategory: "BusinessApplication",
          applicationSubCategory: locale === "en" ? "Tutoring school management, CRM and AI customer service" : "補習班管理系統、招生 CRM、LINE AI 客服",
          operatingSystem: "Web, LINE",
          description: c.metaDescription,
          url: absoluteUrl(localizedPath(locale, PATH)),
          image: absoluteUrl(platformShots[0].src),
          screenshot: platformShots.map((s) => absoluteUrl(s.src)),
          inLanguage: "zh-TW",
          publisher: { "@id": absoluteUrl("/#organization") },
          featureList: platformModules.map((m) => m.title[locale]),
          audience: { "@type": "BusinessAudience", audienceType: locale === "en" ? "Tutoring schools (cram schools) in Taiwan" : "台灣補習班與補教機構" },
          offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "TWD", description: c.pricingBody }, availability: "https://schema.org/InStock" },
        }}
      />
      <JsonLd data={faqJsonLd(faqItems)} />

      <section aria-labelledby="platform-title" className="relative overflow-hidden border-b border-line bg-gradient-to-br from-white via-page to-soft-blue pt-12 pb-14 md:pt-16 md:pb-20">
        <BrandPattern className="-top-36 -right-36 size-[560px] opacity-50" />
        <Container className="relative">
          <Breadcrumb locale={locale} items={[{ name: c.nav, href: PATH }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div>
              <SectionEyebrow>{c.eyebrow}</SectionEyebrow>
              <h1 id="platform-title" className="mt-5 text-[clamp(1.875rem,3.6vw,3rem)] font-bold leading-[1.25] tracking-tight text-navy">
                {f.title[locale].split(/(?<=[，,])\s*/).map((part, i) => (
                  <span key={i} className={i ? "block text-brand" : "block"}>{part}</span>
                ))}
              </h1>
              <p className="text-body-lg mt-6 max-w-xl text-muted">{c.sub}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {c.chips.map((chip, i) => {
                  const Icon = [MessageCircle, Smartphone, ShieldCheck][i];
                  return (
                    <li key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[0.875rem] font-medium text-navy">
                      <Icon aria-hidden className="size-4 text-brand" />
                      {chip}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="/contact">{c.cta}</PrimaryButton>
                <SecondaryButton href="#modules" arrow={false}>{c.cta2}</SecondaryButton>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <Image src="/platform-badges/csa-star-caiq-level-one.png" alt="CSA STAR CAIQ Level 1" width={56} height={56} />
                <Image src="/platform-badges/csa-star-aicm-level-one.png" alt="CSA STAR AICM Level 1" width={56} height={56} />
                <p className="text-caption max-w-[16rem] font-medium text-navy">{c.badge}</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[18px] border border-line bg-white shadow-[var(--shadow-card)]" style={{ aspectRatio: `${platformShots[0].width} / ${platformShots[0].height}` }}>
              <Image src={platformShots[0].src} alt={platformShots[0].alt[locale]} fill priority sizes="(min-width: 1024px) 620px, 100vw" className="object-cover object-top" />
            </div>
          </div>
        </Container>
      </section>

      <Section labelledBy="outcomes-title">
        <SectionHeading id="outcomes-title" eyebrow={c.outcomesEyebrow} title={c.outcomesTitle} align="center" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {platformOutcomes.map((o) => (
            <li key={o.title.en} className={`${cardBase} p-7`}>
              <h3 className="text-[1.125rem] font-semibold">{o.title[locale]}</h3>
              <p className="mt-2 text-muted">{o.body[locale]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="modules" tone="surface" labelledBy="modules-title" className="scroll-mt-20">
        <SectionHeading id="modules-title" eyebrow={c.modulesEyebrow} title={c.modulesTitle} supporting={c.modulesBody} />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platformModules.map((m) => (
            <li key={m.no} className={`rounded-[var(--radius-card)] border p-6 ${m.base ? "border-brand/40 bg-soft-blue md:col-span-2 lg:col-span-1" : "border-line bg-page"}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.9375rem] font-semibold tabular-nums text-brand">{m.no}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold ${m.base ? "bg-brand text-white" : "bg-white text-muted"}`}>{m.base ? c.base : c.addon}</span>
              </div>
              <h3 className="mt-3 font-semibold">{m.title[locale]}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-muted">{m.body[locale]}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="shots-title">
        <SectionHeading id="shots-title" eyebrow={c.shotsEyebrow} title={c.shotsTitle} supporting={c.shotsNote} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {platformShots.slice(1).map((s) => (
            <figure key={s.src} className={`${cardBase} overflow-hidden`}>
              <div className="relative bg-soft-blue" style={{ aspectRatio: `${s.width} / ${s.height}` }}>
                <Image src={s.src} alt={s.alt[locale]} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover object-top" />
              </div>
              <figcaption className="text-caption p-4 text-muted">{s.alt[locale]}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <SecurityTrust locale={locale} showPartner={false} />

      <ProcessSteps locale={locale} />

      <Section labelledBy="pricing-title">
        <SectionHeading id="pricing-title" eyebrow={c.pricingEyebrow} title={c.pricingTitle} supporting={c.pricingBody} />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {c.pricing.map((p) => (
            <div key={p.title} className={`${cardBase} p-7`}>
              <h3 className="font-semibold">{p.title}</h3>
              <ul className="mt-4 space-y-2">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2 text-navy/85">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface" labelledBy="platform-faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <SectionHeading id="platform-faq-title" eyebrow="FAQ" title={c.faqTitle} />
          <FaqList items={faqItems} />
        </div>
        <p className="text-caption mt-8 text-muted">{c.maker}</p>
      </Section>

      <EnterpriseCta locale={locale} />
    </>
  );
}
